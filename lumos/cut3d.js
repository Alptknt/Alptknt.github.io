// A small block of material seen from above with its front corner cut away, drawn by a shader that steps along each view ray.
// Returns a draw function, or null without WebGL (app.js then shows the flat drawing).
function cut3d(canvas) {
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true });
    if (!gl) return null;
    const names = ['res', 'depth', 'heat', 'hot', 'beam', 'spark', 'age', 'seed', 'turn'];
    const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
    const fragment = `precision highp float;
        uniform vec2 res; uniform float ${names.slice(1).join(', ')};
        const float R = .2, F = 5.1;
        float hole(vec3 p) {
            vec3 r = vec3(R, max(depth, .02), R);
            float a = length(p / r), b = length(p / (r * r));
            // Inside, never more than the true distance to the wall, or rays jump through it and leave marks.
            return a < 1. ? (a - 1.) * min(r.x, r.y) : a * (a - 1.) / b;
        }
        float block(vec3 p) {
            vec3 q = abs(p + vec3(0., .55, 0.)) - vec3(.97, .52, .97);
            return max(length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - .03, min(p.x, p.z));
        }
        float map(vec3 p) { return depth > .01 ? max(block(p), -hole(p)) : block(p); }
        float rand(float n) { return fract(sin(n * 91.7) * 4373.3); }
        void main() {
            float c = cos(.785 + turn), s = sin(.785 + turn);
            vec3 eye = vec3(5.2 * s, 3.9, 5.2 * c), ahead = normalize(vec3(0., -.27, 0.) - eye);
            vec3 side = normalize(cross(ahead, vec3(0., 1., 0.))), up = cross(side, ahead);
            vec2 uv = (gl_FragCoord.xy * 2. - res) / res.y;
            vec3 ray = normalize(ahead * F + side * uv.x + up * uv.y), p;
            float t = 4., near = 1., d;
            for (int i = 0; i < 90; i++) {
                p = eye + ray * t; d = map(p);
                near = min(near, d / t);
                if (d < .0008 || t > 9.) break;
                t += d * .8;
            }
            float cover = d < .0008 ? 1. : clamp(1. - near * F * res.y * .5, 0., 1.);
            vec3 color = vec3(0.);
            if (cover > 0.) {
                vec2 e = vec2(.002, 0.);
                vec3 n = normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx)));
                float light = .42 + .5 * max(dot(n, normalize(vec3(-.35, 1., .55))), 0.) + .12 * max(n.x, 0.);
                float gloss = pow(max(dot(reflect(ray, n), normalize(vec3(-.5, .8, -.6))), 0.), 14.) * .22;
                float from = max(hole(p), 0.), warm = heat > .01 ? pow(1. - smoothstep(0., heat, from), 1.3) : 0.;
                vec3 metal = vec3(.47, .53, .62) * light + gloss;
                color = mix(metal, vec3(.96, .19, .25) * (.62 + .45 * light), warm);
                color += vec3(1., .5, .16) * pow(warm, 5.) * (.25 + .6 * hot);
                if (depth > .01 && abs(hole(p)) < .006 && p.y < -.004) color = mix(vec3(.1, .12, .16), vec3(1., .55, .25), .25 + .6 * hot) * (.5 + .7 * light);
            }
            // Light and sparks are added on top of the block.
            float at = -dot(eye.xz, ray.xz) / dot(ray.xz, ray.xz);
            vec3 b = eye + ray * at;
            float glow = 0., wide = .028 + .035 * max(b.y, 0.);
            if (b.y > -depth && (cover < .5 || at < t + .06)) {
                float r = length(b.xz) / wide;
                glow = beam * (exp(-r * r) + .22 * exp(-r * .7)) * smoothstep(1.9, .9, b.y);
            }
            float sparks = 0.;
            for (int i = 0; i < 14; i++) {
                float k = float(i) + seed * 14., old = age, turnTo = 6.283 * rand(k + 20.), out_ = .15 + .5 * rand(k + 40.);
                vec3 q = vec3(cos(turnTo) * out_ * old, (1.1 + .7 * rand(k + 60.)) * old - 1.1 * old * old, sin(turnTo) * out_ * old);
                float r = length(cross(q - eye, ray)) / .016;
                sparks += exp(-r * r) * (1. - old);
            }
            sparks *= spark;
            color = color * cover + vec3(1., .93, .9) * glow + vec3(1., .62, .3) * sparks;
            gl_FragColor = vec4(min(color, 1.), clamp(cover + glow + sparks, 0., 1.));
        }`;
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, code);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
    const at = Object.fromEntries(names.map(n => [n, gl.getUniformLocation(program, n)]));
    return values => {
        // Every pixel is costly, so sharp screens get no extra ones.
        const sharp = 1.25, w = Math.round(canvas.clientWidth * sharp), h = Math.round(canvas.clientHeight * sharp);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
        gl.uniform2f(at.res, w, h);
        for (const n of names.slice(1)) gl.uniform1f(at[n], values[n]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
}

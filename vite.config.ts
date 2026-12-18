import { Agent } from 'node:http';
import { createConnection } from 'node:net';

const miaAgent = new Agent();
miaAgent.createConnection = () =>
    createConnection({ path: '/tmp/mia-runtime/backend.sock' });

import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
    server: {
        host: '127.0.0.1',
        port: 5173,
        strictPort: true,
        proxy: {
            '^/(api|health|ollama|openai|ws)(/|$)': {
                target: 'http://localhost',
                agent: miaAgent,
                ws: true
            }
        }
    },
	plugins: [
{
 name:'mia-contact-dev',
 apply:'serve',
 configureServer(server) {
  server.middlewares.use('/api/contact',async(req,res)=>{
   try{
    const {readFileSync}=await import('node:fs');
    const cfg=Object.fromEntries(readFileSync('/home/lee1967/.config/mia/contact.env','utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>[l.slice(0,l.indexOf('=')),l.slice(l.indexOf('=')+1)]));
    const mod=await server.ssrLoadModule('/api/contact.js');
    await mod.default(req,res,cfg);
   }catch{res.statusCode=503;res.end('Unavailable')}
  });
 }
},
		sveltekit(),
		viteStaticCopy({
			targets: [
				{
					src: 'node_modules/onnxruntime-web/dist/*.jsep.*',

					dest: 'wasm'
				}
			]
		})
	],
	define: {
		APP_VERSION: JSON.stringify(process.env.npm_package_version),
		APP_BUILD_HASH: JSON.stringify(process.env.APP_BUILD_HASH || 'dev-build')
	},
	build: {
		sourcemap: true
	},
	worker: {
		format: 'es'
	},
	esbuild: {
		pure: process.env.ENV === 'dev' ? [] : ['console.log', 'console.debug', 'console.error']
	}
});

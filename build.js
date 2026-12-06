import {
	build
} from 'esbuild';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function bundle (format, outfile)
{
	return build({
		entryPoints : [
			'./src/crumble.js'
		],
		format,
		outfile,
		bundle : true,
		minify : true,
		target : 'es2015'
	});
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

await Promise.all([
	bundle('esm', 'crumble.js'),
	bundle('cjs', 'crumble.cjs')
]);

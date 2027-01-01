const fs=require('fs')
let markup=fs.readFileSync('dist/index.html','utf8')
 .replace(/<link rel="stylesheet" crossorigin href="\.\/(.*?)">/,(_,file)=>'<style>'+fs.readFileSync('dist/'+file,'utf8')+'</style>')
 .replace(/<script type="module" crossorigin src="\.\/(.*?)"><\/script>/,(_,file)=>'<script type="module">'+fs.readFileSync('dist/'+file,'utf8').replaceAll('</script>','<\\/script>')+'</script>')
for(let name of fs.readdirSync('dist/assets')){
 if(!/\.(png|jpg)$/.test(name))continue
 const url='data:image/'+(name.endsWith('png')?'png':'jpeg')+';base64,'+fs.readFileSync('dist/assets/'+name).toString('base64')
 markup=markup.replaceAll('./assets/'+name,url).replaceAll('./'+name,url).replaceAll(name,url)
}
fs.mkdirSync('./outputs',{recursive:true})
fs.writeFileSync('./outputs/Destiny-React.html',markup)



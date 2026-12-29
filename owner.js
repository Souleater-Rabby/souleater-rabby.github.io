const upload='https://github.com/Souleater-Rabby/souleater-rabby.github.io/upload/main/photos'
for(const [id,name] of Object.entries({govgrid:'GovGrid Bangladesh',railway:'Smart Bangladesh Railway',freshcart:'FreshCart',bmi:'BMI Calculator'})){
 const card=document.querySelector('template').content.firstElementChild.cloneNode(true)
 const [title,file,input,img,status,save,link]=card.children
 title.textContent=name
 file.textContent=save.download=id+'.png'
 input.setAttribute('aria-label',name+' photo')
 link.href=upload
 input.onchange=async()=>{
  const photo=input.files[0]
  if(!photo)return
  input.disabled=true
  if(save.href)URL.revokeObjectURL(save.href)
  save.hidden=img.hidden=true
  status.textContent='Preparing preview...'
  try{
   if(photo.size>15728640||!['image/png','image/webp','image/jpeg'].includes(photo.type))throw Error()
   const bmp=await createImageBitmap(photo)
   const canvas=document.createElement('canvas'),scale=Math.min(1,2000/Math.max(bmp.width,bmp.height))
   canvas.width=Math.max(1,Math.round(bmp.width*scale))
   canvas.height=Math.max(1,Math.round(bmp.height*scale))
   canvas.getContext('2d').drawImage(bmp,0,0,canvas.width,canvas.height)
   bmp.close()
   const blob=await new Promise(done=>canvas.toBlob(done,'image/png'))
   save.href=img.src=URL.createObjectURL(blob)
   save.hidden=img.hidden=false
   status.textContent='Preview only. Save as '+save.download+' before uploading.'
  }catch{status.textContent='Choose a valid JPG, PNG or WebP under 15 MB.'}
  finally{input.disabled=false;input.value=''}
 }
 document.querySelector('main').append(card)
}

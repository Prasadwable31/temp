document.querySelectorAll('.filters button').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filters .selected').classList.remove('selected');button.classList.add('selected')}));
document.querySelectorAll('details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('details').forEach(other=>{if(other!==detail)other.open=false})}));
document.querySelector('.nav-toggle').addEventListener('click',()=>alert('Mobile navigation would open here.'));

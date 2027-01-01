document.addEventListener('DOMContentLoaded',()=>{
  const menuBtn=document.getElementById('menuBtn');
  const sidebar=document.getElementById('sidebar');
  if(menuBtn&&sidebar) menuBtn.addEventListener('click',()=>sidebar.classList.toggle('open'));
  const statusText={
    light:{on:'On · 80% brightness',off:'Off · 0% brightness'},
    fan:{on:'On · Speed 2',off:'Off · Standby'},
    ac:{on:'On · 24°C',off:'Off · 24°C'}
  };
  document.querySelectorAll('input[data-device]').forEach(input=>{
    const device=input.dataset.device;
    const update=()=>{
      document.querySelectorAll('#'+device+'Status').forEach(el=>el.textContent=input.checked?statusText[device].on:statusText[device].off);
      const card=input.closest('.device-card');
      if(card){const tag=card.querySelector('.status-tag');if(tag){tag.classList.toggle('online',input.checked);tag.classList.toggle('standby',!input.checked);tag.textContent=input.checked?'● Online':'● Standby';}}
    };
    input.addEventListener('change',update);
  });
});
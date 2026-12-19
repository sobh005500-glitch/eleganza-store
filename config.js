const FB={apiKey:'AIzaSyD_EjBqVUnjmdQNrWT-enrxznobI3nOcQw',authDomain:'amore1.firebaseapp.com',projectId:'amore1',appId:'1:316649579560:web:aad3bff20f195a1250411d'};
const CFG={name:'متجر نور',cur:'ج.م',wa:'201000000000',free:1000,ship:50};
const CATS=['إلكترونيات','أزياء','المنزل','العناية'];
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));

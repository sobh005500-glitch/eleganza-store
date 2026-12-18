const FB={apiKey:'AIzaSyD_EjBqVUnjmdQNrWT-enrxznobI3nOcQw',authDomain:'firebaseapp.com',projectId:'amore1',appId:'1:316649579560:web:334df58d2ca56eec50411d'};
const CFG={name:'Eleganza',cur:'€',wa:'393512681881',free:100,ship:5};
const CATS=['إلكترونيات','أزياء','المنزل','العناية'];
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));

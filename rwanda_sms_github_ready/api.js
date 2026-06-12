const API='http://localhost:5000/api';
async function login(email,password){
 return fetch(API+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})}).then(r=>r.json());
}


let records = [
   {id: 1, name:'Sundar'},
   {id: 2, name:'Sundar'}, 
   {id: 3, name:'Sundar'}, 
   {id: 4, name:'Sundar'}, 
   {id: 5, name:'Sundar'}, 
   {id: 6, name:'Sundar'}, 
   {id: 7, name:'Sundar'}, 
   {id: 8, name:'Sundar'}, 
   {id: 9, name:'Sundar'}, 
   {id: 0, name:'Sundar'}, 
   {id: 11, name:'Sundar'}, 
   {id: 12, name:'Sundar'}, 
   {id: 13, name:'Sundar'}, 
   {id: 14, name:'Sundar'}, 
   {id: 15, name:'Sundar'}, 
   {id: 16, name:'Sundar'}, 
   {id: 17, name:'Sundar'}, 
   {id: 18, name:'Sundar'}, 
   {id: 19, name:'Sundar'}, 
   {id: 20, name:'Sundar'}
];
let pageSize = 5;

const paginate = (page = 1) =>  records.slice(pageSize * (page - 1), pageSize * page);

console.log(paginate(1));
console.log(paginate(2));
console.log(paginate(3));
console.log(paginate(4));
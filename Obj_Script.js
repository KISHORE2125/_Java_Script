const students={
    name:"john",
    marks:{
        maths:90,
        science:100,
        tamil:60
    }
};
    for(const mark in students.marks){
       console.log(mark,students.marks[mark]);
    
}
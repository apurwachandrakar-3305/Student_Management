let studentsInfo=[]
const addStudents=(student)=>{
studentsInfo.push(student)
}
const getAllStudents=()=>{
    console.log(studentsInfo);
}
const findStudentByid=(id)=>{
    const s= studentsInfo.find(s=>s.id===id);
    console.log(s);
}
const updateStudent=(id,updatedData)=>{
    let index = studentsInfo.findIndex(s=>s.id===id);
    studentInfo[index]={
        ...studentInfo[index],
        ...updatedData
    }
    console.log(user)
}
const deleteStudent=(id)=>{
    studentsInfo=studentsInfo.filter(s=>s.id!=id);
    console.log(studentsInfo)
}
const searchStudent=(name)=>{
   const students=studentsInfo.filter(s=>s.name===name);
   return students;
}
const getStudentsByDepartment=(dep)=>{
    const students = studentsInfo.filter((s) => s.department === dep);
    return students;
}
const getActiveStudents=()=>{
    const students = studentsInfo.filter((s) => s.isActive===true);
    return students;
}
const getTopStudents=(topMarks)=>{
    const students = studentsInfo.filter((s) => s.cgpa >=topMarks);
    return students;
}
const countStudents=()=>{
    const totalStudents=studentsInfo.reduce((accum,currVal,idx,arr)=>{
        accum=idx;
        return accum+1;
    },0)
    return totalStudents
}
const calculateAverageCGPA = () => {
  const totalStudents = countStudents();

  if (totalStudents === 0) {
    return 0;
  }

  const totalCgpa = studentsInfo.reduce((acc, student) => {
    return acc + student.cgpa;
  }, 0);

  return totalCgpa / totalStudents;
};
const highestCgpa=()=>{

    const cgPa=studentsInfo.reduce((accum,currVal,idx,arr)=>{
        return accum>(currVal.cgpa)?accum:currVal.cgpa;
    },0)
    return cgPa;
}
const getDepartmentCount=()=>{
    const result= studentsInfo.reduce((accum,currVal,idx,arr)=>{
        if(accum[currVal.department]){
            accum[currVal.department]++;
        }
        else{
           accum[currVal.department]=1; 
        }
        return accum;

    },{})
    return result;
}
const getAllStudentNames=()=>{
    const studentNames=studentsInfo.reduce((accum,currVal,idx)=>{
        accum.push(currVal.name)
        return accum;
    },[])
    return studentNames;
}
const studentCard=()=>{
    const result= studentsInfo.reduce((accum,currVal)=>{
        const temp={
            id:currVal.id,
            name:currVal.name
        }
        accum.push(temp);
        return accum;
    },[])
    return result;
}


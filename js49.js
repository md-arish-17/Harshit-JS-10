//function practice

function findTarget(array,target){
    for(let i = 0; i < array.length; i++)
    {
        if(array[i]===target)
        return i 
    }
    
        return -1
}

const myArray = [1,5,7,27]
const ans = findTarget(myArray,27)
console.log(ans)
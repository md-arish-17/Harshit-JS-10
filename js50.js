//function expression

const sing = function()
{
    console.log("happy birthday to you")
}
sing()
sing()
sing()

const sumTwoNumbers = function(num1,num2)
{
    return num1 + num2
}
const myVar = sumTwoNumbers(4,8)
console.log(myVar)

const firstChar = function(string)
{
    return string[0]
}
console.log(firstChar("hfail"))

const isEven = function(number)
{
    if(number % 2 === 0)
    {
        return true
    }
    else{
        return false
    }
}
console.log(isEven(6))

const findTarget = function(array,target)
{
    for(let i = 0; i < array.length; i++)
    {
        if(array[i]===target)
        return i
    }
    return -1
}
const myArray = [2,7,83,6]
const ans = findTarget(myArray,6)
console.log(ans)
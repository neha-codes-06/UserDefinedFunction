// let arr=[1,2,3,4,5,6]
// let start=1
// let end=4
// function mySlice(arr,start,end){
//     let removedValue=[]
//     for(let i=start;i<end;i++){
//         removedValue.push(arr[i])

        
//     }
//     return removedValue
    
// }
// console.log(mySlice(arr,start,end))


let arr=[1,2,3,4,5,6]
let start=1
let end=4
function mySlice(arr,start,end){
    let removedValue=[]
    for(let i=0;i<arr.length;i++){
        if(!i===start && !i<end){
            

        }
        

        
    }
    return removedValue
    
}
console.log(mySlice(arr,start,end))

// let arr=[1,2,3,4]
// let newArr=arr.slice(0,2)
// console.log(newArr)
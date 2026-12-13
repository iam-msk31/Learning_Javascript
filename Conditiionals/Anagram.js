// let str ='listen'
// let str_2 ='silent'
// res=''
// if(str.length===str_2.length){

// }


let str ='listen'
let str_2 ='silent'
let newstr = str.split('').sort().join('');
let newstr_2 = str_2.split('').sort().join('');
    if(newstr===newstr_2){
        console.log('Anagram')

    }
    else{
        console.log('Not Anagram')
    }


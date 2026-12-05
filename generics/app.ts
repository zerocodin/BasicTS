function swap<T>(arr:T[],index1:number, index2:number):T[]{

    return []
}

swap([1,2,3],0,3)
swap(['hello', 'hi', 'how are you'],1,2)

// const num:Array<Number>=[1,4,2]

const p:Promise<number> = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve(100)
    },1000)
})
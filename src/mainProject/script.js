const obj = {name: 'мечник', 
    health: 10, 
    level: 2, 
    attack: 80, 
    defence: 40
}
export default function orderByProps(obj, array) {
    const returnArray = [];
    let object = {...obj};
    for (let i = 0;i < array.length;i++) {
        if (object.hasOwnProperty(`${array[i]}`)) {
            returnArray.push({"key": `${array[i]}`, "value": object[array[i]]});
            delete object[array[i]];
        }
    }
    let keyAlf = []
    for (key in object) {
        keyAlf.push(key)
    }
    keyAlf.sort();
    keyAlf.forEach((elem) => {
        returnArray.push({"key": elem, "value": object[elem]});
    })
    return returnArray
}
console.log(orderByProps(obj, ["name", "level"]))
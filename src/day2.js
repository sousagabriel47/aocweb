
function day2(input) {
    const ids = input.split(",");
    let invalid = 0;
    let part1, part2;
    for(i = 0; i < ids.length; i++){
        let [low, high] = ids[i].split('-').map(Number); // converte para número
        let num = ''
        for (k = low; k <= high; k++){
            num = k.toString();
            if (num.length % 2 == 0){
                if (num.slice(0, num.length/2) == num.slice(num.length/2, num.length+1)){
                    invalid = invalid + k;
                }
            }
        }
    }
    part1 = invalid
    invalid = 0;

    for(i = 0; i < ids.length; i++){
        let [low, high] = ids[i].split('-').map(Number); // converte para número
        let num = ''
        for (k = low; k <= high; k++){
            num = k.toString();
            for (l = 1; l<=num.length ; l++){
                subnum = num.slice(0,l)
                if (num.indexOf(subnum) == (num.lastIndexOf(subnum)-1)){
                    invalid += k
                    console.log(k)
                }
            }
        }
    }
    part2 = invalid
    return `Parte 1: ${part1} Parte 2: ${part2}`;
}

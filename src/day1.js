function day1(input) {
    const cmds = input.split("\n");
    var dial = 50;
    var dir = '';
    var len = 0;
    var pass = 0;
    var last = -1;
    for (i=0; i<cmds.length; i++){
        dir = cmds[i][0]
        len = Number(cmds[i].replace(dir, '')) % 100
        over = parseInt(len / 100, 10)
        last = dial
        if (dir == 'L'){
            dial = dial - len
            if (dial < 0){
                dial = 100 + dial
                over += 1
            }

        }else{
            if(dir == 'R'){
                dial += len
                if (dial > 99){
                    over += 1;
                }
                dial = dial % 100;
            }
        }
        if (dial == 0){
            pass++;
            if (over){
                over -= 1;
            }
        }

        if (last == 0){
            if (over){
                over -= 1;
            }
        }

        pass += over;
        console.log(dir, len, dial, pass, over)
    }
    console.log('Parte1:', pass)
    return "Parte 1: " & pass;
}

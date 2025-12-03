
function day1(input) {
    const cmds = input.split("\n");
    let dial = 50;
    let pass = 0;
    let last = -1;
    let part1, part2;

    for (let i = 0; i < cmds.length; i++) {
        let dir = cmds[i][0];
        let len = Number(cmds[i].replace(dir, '')) % 100;
        if (dir === 'L') {
            dial -= len;
            if (dial < 0) {
                dial = 100 + dial;
            }
        } else if (dir === 'R') {
            dial += len;
            dial = dial % 100;
        }

        if (dial === 0) {
            pass++;
        }
    }
    part1 = pass
    pass = 0
    dial = 50
    for (let i = 0; i < cmds.length; i++) {
        let dir = cmds[i][0];
        let len = Number(cmds[i].replace(dir, '')) % 100;
        let over = parseInt(Number(cmds[i].replace(dir, '')) / 100, 10);
        last = dial;

        if (dir === 'L') {
            dial -= len;
            if (dial < 0) {
                dial = 100 + dial;
                over += 1;
            }
        } else if (dir === 'R') {
            dial += len;
            if (dial > 99) {
                over += 1;
            }
            dial = dial % 100;
        }

        if (dial === 0) {
            pass++;
            if (over) over -= 1;
        }
        if (last === 0) {
            if (over) over -= 1;
        }
        pass += over;
    }
    part2 = pass
    return `Parte 1: ${part1} Parte 2: ${part2}`;
}

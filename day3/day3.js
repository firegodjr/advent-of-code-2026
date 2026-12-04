import {readFile} from 'node:fs/promises';

function str_to_map(str) {
    var lines = str.split('\n')
    var map = [];
    for (let i = 0; i < lines.length; i++) {
        map.push([...lines[i]])
    }
    return map;
}

function str_to_binary(str) {
    var lines = str.replaceAll("#","1").replaceAll(".","0").split('\n')
    let binaryLines = []
    for (let i = 0; i < lines.length; i++) {
        lines[i].padEnd(144, "0");
        console.log(lines[i]);
        binaryLines.push(parseInt(lines[i], 2));
    }

    return binaryLines;
}

function count_ones(n) {
    let count = 0;

    while (n > 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}

readFile('../input/day3.txt')
    .then(res => res.toString())
    .then(map => {
        const binMap = str_to_binary(map);
        let count = 0;

        for (let line = 0; line < binMap.length-1; line++) {
            for (let lncmp = line+1; lncmp < binMap.length-1; lncmp++) {
                const cmp = binMap[lncmp] & binMap[line]

                // If it's a power of two (e.g. no squares)
                if (cmp > 0 && (cmp & (cmp - 1)) == 0) {
                }
                // If there's at least two ones then it's not a power of two! 
                // And we have n-1 squares!
                else {
                    console.log(line, lncmp, cmp.toString(2));
                    const ones = count_ones(cmp);
                    if (ones > 0)
                        count += ones - 1;
                }
            }
        }

        console.log(count);
    });

function day1(input) {
    const numbers = input.split("\n");
    var a = [], b = [];
    var simi = 0;
    for (i=0; i<numbers.length; i++){


        a[i] = numbers[i].split("   ")[0]
        b[i] = numbers[i].split("   ")[1];
    }
    
        
    console.log(simi)

    a.sort()
    b.sort()
    var dist=0;
    for (i=0; i<a.length;i++){
        dist += Math.abs(a[i] - b[i])
    }
    console.log(a)
    for (i=0; i<a.length;i++){
        simi += b.filter(el => el == a[i]).length*a[i]
    }
    console.log(simi)
    return "Parte 1: "+ dist +"\nParte 2: "+ simi;
}

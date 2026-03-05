$("#ordenar").click(function () {
    var x = parseInt($("#txtvalor1").val());
    var y = parseInt($("#txtvalor2").val());
    var z = parseInt($("#txtvalor3").val());
    var resultado = String()

    if (z < y && y < x) {
        resultado = ("z = " + z + ", y = " + y + ", x = " + x)
    }
    //z, y, x   321
    else if (z < x && x < y) {
        resultado = ("z = " + z + ", x = " + x + ", y = " + y)
    }
    //z, x, y   312
    else if (y < x && x < z) {
        resultado = ("y = " + y + ", x = " + x + ", z = " + z)
    }
    //y, x, z   213
    else if (y < z && z < x) {
        resultado = ("y = " + y + ", z = " + z + ", x = " + x)
    }
    //y, z, x  231
    else if (x < y && y < z) {
        resultado = ("x = " + x + ", y = " + y + ", z = " + z)
    }
    //x, y, z  123
    else if (x < z && z < y) {
        resultado = ("x = " + x + ", z = " + z + ", y = " + y)
    }
    //x, z, y  132
    $("#txtresultado").html(resultado)
})
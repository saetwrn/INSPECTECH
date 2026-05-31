<?php

include("conexion.php");

$id = $_POST["id"];

$serie = $_POST["serie"];

$metodo = $_POST["metodo"];

$estado = $_POST["estado"];

$fecha = $_POST["fecha"];

$verificar = "SELECT *
FROM inspecciones
WHERE serie = '$serie'
AND id <> $id";

$resultado =
$conn->query($verificar);

if($resultado->num_rows > 0){

    echo "Ya existe una inspección con esa serie";

    exit();

}

/* Verificar si se cargó una nueva imagen */

if(
isset($_FILES["foto"]) &&
$_FILES["foto"]["size"] > 0
){

    $foto =
    base64_encode(
        file_get_contents(
            $_FILES["foto"]["tmp_name"]
        )
    );

    $foto =
    "data:" .
    $_FILES["foto"]["type"] .
    ";base64," .
    $foto;

    $sql = "UPDATE inspecciones SET

    serie = '$serie',
    metodo = '$metodo',
    estado = '$estado',
    fecha = '$fecha',
    foto = '$foto'

    WHERE id = $id";

}else{

    $sql = "UPDATE inspecciones SET

    serie = '$serie',
    metodo = '$metodo',
    estado = '$estado',
    fecha = '$fecha'

    WHERE id = $id";

}

if($conn->query($sql) === TRUE){

    header(
    "Location: ../historial.html"
    );

    exit();

}else{

    echo "Error: " .
    $conn->error;

}

$conn->close();

?>

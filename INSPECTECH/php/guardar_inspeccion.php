<?php

include("conexion.php");

$serie = $_POST["serie"];
$metodo = $_POST["metodo"];
$estado = $_POST["estado"];
$fecha = $_POST["fecha"];
$foto = $_POST["foto"];

$verificar = "SELECT *
FROM inspecciones
WHERE serie = '$serie'";

$resultado =
$conn->query($verificar);

if($resultado->num_rows > 0){

    echo "La serie ya existe";

    exit();

}

$sql = "INSERT INTO inspecciones
(serie, metodo, estado, fecha, foto)
VALUES
('$serie',
 '$metodo',
 '$estado',
 '$fecha',
 '$foto')";

if($conn->query($sql) === TRUE){

    echo "Inspección guardada correctamente";

}else{

    echo "Error: " .
    $conn->error;

}

$conn->close();

?>
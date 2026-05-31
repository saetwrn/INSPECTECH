<?php

include("conexion.php");

$serie = $_GET["serie"];

$sql = "SELECT *
FROM inspecciones
WHERE serie LIKE '%$serie%'";

$resultado =
$conn->query($sql);

$datos = [];

while(
$fila =
$resultado->fetch_assoc()
){

    $datos[] = $fila;

}

header("Content-Type: application/json");

echo json_encode($datos);

$conn->close();

?>
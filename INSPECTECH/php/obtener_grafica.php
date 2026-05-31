<?php

include("conexion.php");

$aprobadas =
$conn->query(
"SELECT COUNT(*) AS total
FROM inspecciones
WHERE estado='Aprobado'"
)->fetch_assoc();

$reparacion =
$conn->query(
"SELECT COUNT(*) AS total
FROM inspecciones
WHERE estado='En reparación'"
)->fetch_assoc();

$fuera =
$conn->query(
"SELECT COUNT(*) AS total
FROM inspecciones
WHERE estado='Fuera de servicio'"
)->fetch_assoc();

$datos = [

    "aprobadas" =>
    $aprobadas["total"],

    "reparacion" =>
    $reparacion["total"],

    "fuera" =>
    $fuera["total"]

];

header("Content-Type: application/json");

echo json_encode($datos);

$conn->close();

?>
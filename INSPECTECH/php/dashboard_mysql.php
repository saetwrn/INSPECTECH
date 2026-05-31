<?php

include("conexion.php");

$total =
$conn->query(
"SELECT COUNT(*) AS total
FROM inspecciones"
)->fetch_assoc();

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

$alertas =
$conn->query(
"SELECT COUNT(*) AS total
FROM inspecciones
WHERE DATE_ADD(fecha, INTERVAL 6 MONTH)
<= CURDATE()"
)->fetch_assoc();

$datos = [

    "total" =>
    $total["total"],

    "aprobadas" =>
    $aprobadas["total"],

    "reparacion" =>
    $reparacion["total"],

    "fuera" =>
    $fuera["total"],

    "alertas" =>
    $alertas["total"]

];

header('Content-Type: application/json');

echo json_encode($datos);

$conn->close();

?>
<?php

include("conexion.php");

$sql = "SELECT * FROM inspecciones";

$resultado = $conn->query($sql);

while($fila = $resultado->fetch_assoc()){

    echo $fila["serie"] .
    " - " .
    $fila["metodo"] .
    " - " .
    $fila["estado"] .
    "<br>";

}

$conn->close();

?>
<?php

include("conexion.php");

$id = $_GET["id"];

$sql = "DELETE FROM inspecciones
WHERE id = $id";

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
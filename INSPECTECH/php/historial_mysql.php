<?php

include("conexion.php");

$sql = "SELECT * FROM inspecciones";

$resultado = $conn->query($sql);

echo "<table border='1'>";
echo "<tr>
<th>Serie</th>
<th>Método</th>
<th>Estado</th>
<th>Fecha</th>
</tr>";

while($fila = $resultado->fetch_assoc()){

echo "<tr>";

echo "<td>".$fila["serie"]."</td>";
echo "<td>".$fila["metodo"]."</td>";
echo "<td>".$fila["estado"]."</td>";
echo "<td>".$fila["fecha"]."</td>";

echo "<td>

<a href='editar_inspeccion.php?id=".$fila["id"]."'>
Editar
</a>

|

<a href='eliminar_inspeccion.php?id=".$fila["id"]."'>
Eliminar
</a>

</td>";

echo "</tr>";

}

echo "</table>";

$conn->close();

?>
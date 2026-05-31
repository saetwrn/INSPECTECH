<?php

include("conexion.php");

$id = $_GET["id"];

$sql = "SELECT * FROM inspecciones
WHERE id = $id";

$resultado = $conn->query($sql);

$fila = $resultado->fetch_assoc();

?>

<!DOCTYPE html>

<html lang="es">

<head>

<meta charset="UTF-8">

<meta name="viewport"
content="width=device-width, initial-scale=1.0">

<title>Editar Inspección</title>

<link rel="stylesheet"
href="../css/estilos.css">

</head>

<body>

<header>

<h1>INSPECTECH</h1>

<nav>

<a href="../dashboard.html">
Inicio
</a>

<a href="../inspecciones.html">
Inspecciones
</a>

<a href="../historial.html">
Historial
</a>

<a href="../reportes.html">
Reportes
</a>

</nav>

</header>

<section class="contenedor">

<h2>Editar Inspección</h2>

<form
action="actualizar_inspeccion.php"
method="POST"
enctype="multipart/form-data">

<input
type="hidden"
name="id"
value="<?php echo $fila['id']; ?>">

<label>Número de Serie</label>

<input
type="text"
name="serie"
value="<?php echo $fila['serie']; ?>"
required>

<label>Método</label>

<select
name="metodo"
required>

<option
value="VT"
<?php if($fila['metodo']=="VT") echo "selected"; ?>>
VT
</option>

<option
value="MPI"
<?php if($fila['metodo']=="MPI") echo "selected"; ?>>
MPI
</option>

<option
value="PT"
<?php if($fila['metodo']=="PT") echo "selected"; ?>>
PT
</option>

<option
value="UT"
<?php if($fila['metodo']=="UT") echo "selected"; ?>>
UT
</option>

</select>

<label>Estado</label>

<select
name="estado"
required>

<option
value="Aprobado"
<?php if($fila['estado']=="Aprobado") echo "selected"; ?>>
Aprobado
</option>

<option
value="En reparación"
<?php if($fila['estado']=="En reparación") echo "selected"; ?>>
En reparación
</option>

<option
value="Fuera de servicio"
<?php if($fila['estado']=="Fuera de servicio") echo "selected"; ?>>
Fuera de servicio
</option>

</select>

<label>Fecha</label>

<input
type="date"
name="fecha"
value="<?php echo $fila['fecha']; ?>"
required>

<label>Evidencia actual</label>

<br><br>

<img
src="<?php echo $fila['foto']; ?>"
class="miniatura">

<br><br>

<label>Cambiar evidencia (opcional)</label>

<input
type="file"
name="foto"
accept="image/*">

<br><br>

<button type="submit">

Actualizar Inspección

</button>

</form>

</section>

</body>

</html>

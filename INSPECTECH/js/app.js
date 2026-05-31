/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

let indiceEditar = -1;

function login() {

let usuario =
document.getElementById("usuario").value;

let password =
document.getElementById("password").value;

if(usuario === "admin" &&
password === "1234"){

    localStorage.setItem("rol","admin");
    localStorage.setItem("usuario","Administrador");

    window.location.href =
    "dashboard.html";
}

else if(usuario === "inspector" &&
password === "1234"){

    localStorage.setItem("rol","inspector");
    localStorage.setItem("usuario","Inspector");    

    window.location.href =
    "dashboard.html";
}

else{

    document.getElementById("mensaje")
    .innerHTML =
    "Usuario o contraseña incorrectos";

}

}

function guardarInspeccion() {

    let serie =
    document.getElementById("serie").value;

    let metodo =
    document.getElementById("metodo").value;

    let estado =
    document.getElementById("estado").value;

    let fecha =
    document.getElementById("fecha").value;

    let foto =
    document.getElementById("foto").files[0];

    if(serie === "" ||
       metodo === "" ||
       fecha === "" ||
       !foto){

        document.getElementById("respuesta").innerHTML =
        "Completa todos los campos";

        return;
    }

    let lector =
    new FileReader();

    lector.onload = function(e){

        let fotoBase64 =
        e.target.result;

        let formData =
        new FormData();

        formData.append(
            "serie",
            serie
        );

        formData.append(
            "metodo",
            metodo
        );

        formData.append(
            "estado",
            estado
        );

        formData.append(
            "fecha",
            fecha
        );

        formData.append(
            "foto",
            fotoBase64
        );

        fetch(
            "php/guardar_inspeccion.php",
            {
                method: "POST",
                body: formData
            }
        )

        .then(response =>
            response.text()
        )

        .then(data => {

            document.getElementById("respuesta")
            .innerHTML = data;

            document.getElementById("serie").value = "";
            document.getElementById("metodo").value = "";
            document.getElementById("fecha").value = "";
            document.getElementById("foto").value = "";

        })

        .catch(error => {

            document.getElementById("respuesta")
            .innerHTML =
            "Error al guardar";

            console.log(error);

        });

    };

    lector.readAsDataURL(foto);

}

function cargarHistorial() {

    let tabla =
    document.getElementById("tablaHistorial");

    if(!tabla) return;

    fetch(
        "php/obtener_inspecciones.php"
    )

    .then(response =>
        response.json()
    )

    .then(datos => {

        tabla.innerHTML = "";

        datos.forEach((i,index) => {

            let claseEstado = "";

            if(i.estado === "Aprobado"){
                claseEstado = "estado-aprobado";
            }

            if(i.estado === "En reparación"){
                claseEstado = "estado-reparacion";
            }

            if(i.estado === "Fuera de servicio"){
                claseEstado = "estado-fuera";
            }

            let fechaInspeccion =
            new Date(i.fecha);

            let proximaInspeccion =
            new Date(fechaInspeccion);

            proximaInspeccion.setMonth(
                proximaInspeccion.getMonth() + 6
            );

            let fechaProxima =
            proximaInspeccion
            .toISOString()
            .split("T")[0];

            let rol =
            localStorage.getItem("rol");

            let botones = "";

            if(rol === "admin"){

                botones = `
                    <button
                    class="btn-editar"
                    onclick="editarMySQL(${i.id})">
                    Editar
                    </button>

                    <button
                    class="btn-eliminar"
                    onclick="eliminarMySQL(${i.id})">
                    Eliminar
                    </button>
                    `;

            }else{

                botones =
                "<span>Solo lectura</span>";

            }

            tabla.innerHTML += `
            <tr>

                <td>${i.serie}</td>

                <td>${i.metodo}</td>

                <td>
                    <span class="${claseEstado}">
                        ${i.estado}
                    </span>
                </td>

                <td>${i.fecha}</td>

                <td>${fechaProxima}</td>

                <td>
                    <img
                    src="${i.foto}"
                    class="miniatura">
                </td>

                <td>
                    ${botones}
                </td>

            </tr>
            `;
        });

    })

    .catch(error => {

        console.log(error);

    });

}

cargarHistorial();

function buscarInspeccion() {

    let serieBuscada =
    document.getElementById("buscarSerie").value;

    let tabla =
    document.getElementById("tablaHistorial");

    tabla.innerHTML = "";

    fetch(
        "php/buscar_inspeccion.php?serie="
        + encodeURIComponent(
            serieBuscada
        )
    )

    .then(response =>
        response.json()
    )

    .then(datos => {

        if(datos.length === 0){

            tabla.innerHTML = `
            <tr>
                <td colspan="7"
                style="
                text-align:center;
                color:red;
                font-weight:bold;">
                No se encontraron inspecciones
                con ese número de serie.
                </td>
            </tr>
            `;

            return;

        }

        datos.forEach(i => {

            let claseEstado = "";

            if(i.estado === "Aprobado"){
                claseEstado =
                "estado-aprobado";
            }

            if(i.estado === "En reparación"){
                claseEstado =
                "estado-reparacion";
            }

            if(i.estado === "Fuera de servicio"){
                claseEstado =
                "estado-fuera";
            }

            let fechaInspeccion =
            new Date(i.fecha);

            let proximaInspeccion =
            new Date(fechaInspeccion);

            proximaInspeccion.setMonth(
                proximaInspeccion.getMonth() + 6
            );

            let fechaProxima =
            proximaInspeccion
            .toISOString()
            .split("T")[0];

            let rol =
            localStorage.getItem("rol");

            let botones = "";

            if(rol === "admin"){

                botones = `
                <button
                class="btn-editar"
                onclick="editarMySQL(${i.id})">
                Editar
                </button>

                <button
                class="btn-eliminar"
                onclick="eliminarMySQL(${i.id})">
                Eliminar
                </button>
                `;

            }else{

                botones =
                "<span>Solo lectura</span>";

            }

            tabla.innerHTML += `
            <tr>

                <td>${i.serie}</td>

                <td>${i.metodo}</td>

                <td>
                <span class="${claseEstado}">
                ${i.estado}
                </span>
                </td>

                <td>${i.fecha}</td>

                <td>${fechaProxima}</td>

                <td>
                <img
                src="${i.foto}"
                class="miniatura">
                </td>

                <td>
                ${botones}
                </td>

            </tr>
            `;
        });

    });

}

function mostrarTodas(){

    cargarHistorial();

}

function generarReporte(){

    const { jsPDF } = window.jspdf;

    fetch(
        "php/obtener_reporte.php"
    )

    .then(response =>
        response.json()
    )

    .then(datos => {

        let doc =
        new jsPDF();

        doc.setFontSize(18);

        doc.text(
        "REPORTE DE INSPECCIONES - INSPECTECH",
        10,
        15
        );

        doc.setFontSize(12);

        let y = 30;

        datos.forEach((i,index) => {

            doc.text(
                `${index + 1}. Serie: ${i.serie}`,
                10,
                y
            );

            y += 8;

            doc.text(
                `Metodo: ${i.metodo}`,
                15,
                y
            );

            y += 8;

            doc.text(
                `Estado: ${i.estado}`,
                15,
                y
            );

            y += 8;

            doc.text(
                `Fecha: ${i.fecha}`,
                15,
                y
            );

            y += 12;

            if(y > 260){

                doc.addPage();

                y = 20;

            }

        });

        doc.save(
        "Reporte_INSPECTECH.pdf"
        );

        document.getElementById(
        "reporteMsg"
        ).innerHTML =
        "PDF generado correctamente";

    })

    .catch(error => {

        document.getElementById(
        "reporteMsg"
        ).innerHTML =
        "Error al generar PDF";

        console.log(error);

    });

}

function cerrarSesion(){

    localStorage.removeItem("rol");

    window.location.href =
    "login.html";

}

let usuarioActivo =
document.getElementById("usuarioActivo");

if(usuarioActivo){

    usuarioActivo.innerHTML =
    "Usuario conectado: " +
    localStorage.getItem("usuario");

}

function editarMySQL(id){

    window.location.href =
    "php/editar_inspeccion.php?id=" + id;

}

function eliminarMySQL(id){

    let confirmar =
    confirm(
        "¿Deseas eliminar esta inspección?"
    );

    if(!confirmar){

        return;

    }

    window.location.href =
    "php/eliminar_inspeccion.php?id=" + id;

}

function cargarDashboardMySQL(){

    fetch(
        "php/dashboard_mysql.php"
    )

    .then(response =>
        response.json()
    )

    .then(datos => {

        document.getElementById(
        "totalInspecciones"
        ).innerHTML =
        datos.total;

        document.getElementById(
        "totalAprobadas"
        ).innerHTML =
        datos.aprobadas;

        document.getElementById(
        "totalReparacion"
        ).innerHTML =
        datos.reparacion;

        document.getElementById(
        "totalFueraServicio"
        ).innerHTML =
        datos.fuera;

        document.getElementById(
        "totalAlertas"
        ).innerHTML =
        datos.alertas;

    })

    .catch(error => {

        console.log(error);

    });

}

function cargarGraficaMySQL(){

    let canvas =
    document.getElementById(
    "graficaEstados"
    );

    if(!canvas) return;

    fetch(
        "php/obtener_grafica.php"
    )

    .then(response =>
        response.json()
    )

    .then(datos => {

        new Chart(canvas, {

            type: "pie",

            data: {

                labels: [

                    "Aprobadas",
                    "En reparación",
                    "Fuera de servicio"

                ],

                datasets: [{

                    data: [

                        datos.aprobadas,
                        datos.reparacion,
                        datos.fuera

                    ],

                    backgroundColor: [

                        "#4CAF50",
                        "#FFC107",
                        "#F44336"

                    ]

                }]

            }

        });

    });

}
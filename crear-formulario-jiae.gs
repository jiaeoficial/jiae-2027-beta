function crearFormularioJIAE2027() {
  const propiedades = PropertiesService.getScriptProperties();
  const tituloFormulario = "JIAE 2027 | Presentación de propuestas";
  const titulosPreguntas = [
    "Título de la propuesta",
    "Tipo de presentación",
    "Resumen o descripción de la propuesta",
    "Nombre completo de quien presenta la propuesta",
    "Otras personas autoras o participantes",
    "Institución o afiliación",
    "Correo electrónico de contacto",
    "Palabras clave",
  ];
  let form;
  let paso = "abrir o crear el formulario";

  try {
    const formId = propiedades.getProperty("JIAE_2027_FORM_ID");
    if (formId) {
      form = FormApp.openById(formId);
    } else {
      form = FormApp.create(tituloFormulario, true);
      propiedades.setProperty("JIAE_2027_FORM_ID", form.getId());
    }

    Logger.log("Formulario (edición): " + form.getEditUrl());

    paso = "comprobar preguntas existentes";
    let titulosActuales = form.getItems().map(function (item) {
      return item.getTitle();
    });
    const preguntasCompletas =
      JSON.stringify(titulosActuales) === JSON.stringify(titulosPreguntas);

    if (!preguntasCompletas) {
      if (form.getResponses().length > 0) {
        throw new Error(
          "El formulario ya tiene respuestas y sus preguntas no coinciden con " +
            "las esperadas. No se modificó para proteger las respuestas existentes."
        );
      }

      for (let i = form.getItems().length - 1; i >= 0; i--) {
        form.deleteItem(i);
      }

      paso = "agregar preguntas";
      form
        .setDescription(
          "Formulario de recepción de propuestas para las Jornadas de Inteligencia " +
            "Artificial y Educación (JIAE 2027).\n\n" +
            "Fecha límite: 28 de febrero de 2027. Las jornadas se realizarán " +
            "presencialmente los días 6 y 7 de mayo de 2027 en el ITR Norte UTEC, Rivera.\n\n" +
            "Completá los datos de contacto y describí la propuesta. El equipo organizador " +
            "utilizará estos datos para gestionar la propuesta y comunicarse contigo."
        )
        .setConfirmationMessage(
          "Gracias por enviar tu propuesta a las JIAE 2027. El equipo organizador " +
            "se comunicará contigo por correo electrónico."
        );

      form
        .addTextItem()
        .setTitle(titulosPreguntas[0])
        .setRequired(true);

      form
        .addListItem()
        .setTitle(titulosPreguntas[1])
        .setChoiceValues([
          "Experiencias docentes",
          "Avances de investigación",
          "Trabajos finales de carrera",
          "Conversatorios y talleres",
          "Sesiones de pósteres",
        ])
        .setRequired(true);

      form
        .addParagraphTextItem()
        .setTitle(titulosPreguntas[2])
        .setHelpText("Describe el tema, los objetivos y qué te gustaría compartir.")
        .setRequired(true);

      form
        .addTextItem()
        .setTitle(titulosPreguntas[3])
        .setRequired(true);

      form
        .addParagraphTextItem()
        .setTitle(titulosPreguntas[4])
        .setHelpText("Opcional. Incluye sus nombres y afiliaciones, si corresponde.")
        .setRequired(false);

      form
        .addTextItem()
        .setTitle(titulosPreguntas[5])
        .setRequired(true);

      form
        .addTextItem()
        .setTitle(titulosPreguntas[6])
        .setHelpText("Lo usaremos para comunicarnos sobre esta propuesta.")
        .setValidation(
          FormApp.createTextValidation()
            .requireTextIsEmail()
            .setHelpText("Ingresá una dirección de correo electrónico válida.")
            .build()
        )
        .setRequired(true);

      form
        .addTextItem()
        .setTitle(titulosPreguntas[7])
        .setHelpText("Opcional. Separalas con comas.")
        .setRequired(false);
    }

    paso = "crear o vincular la hoja de respuestas";
    const hojaId = propiedades.getProperty("JIAE_2027_RESPONSE_SHEET_ID");
    let responseSheet;
    if (hojaId) {
      responseSheet = SpreadsheetApp.openById(hojaId);
    } else {
      responseSheet = SpreadsheetApp.create(
        "JIAE 2027 | Respuestas de propuestas"
      );
      propiedades.setProperty(
        "JIAE_2027_RESPONSE_SHEET_ID",
        responseSheet.getId()
      );
    }

    if (form.getDestinationId() !== responseSheet.getId()) {
      form.setDestination(
        FormApp.DestinationType.SPREADSHEET,
        responseSheet.getId()
      );
    }

    paso = "habilitar la recepción de respuestas";
    form.setAcceptingResponses(true);

    titulosActuales = form.getItems().map(function (item) {
      return item.getTitle();
    });
    if (JSON.stringify(titulosActuales) !== JSON.stringify(titulosPreguntas)) {
      throw new Error("La verificación final no encontró todas las preguntas.");
    }

    Logger.log("Preguntas creadas: " + titulosActuales.length);
    Logger.log("Enlace para responder: " + form.getPublishedUrl());
    Logger.log("Enlace para editar el formulario: " + form.getEditUrl());
    Logger.log("Planilla de respuestas: " + responseSheet.getUrl());
  } catch (error) {
    Logger.log("Error al " + paso + ": " + error.message);
    if (form) {
      Logger.log("Formulario para revisar: " + form.getEditUrl());
    }
    throw error;
  }
}

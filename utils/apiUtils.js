export const API_ERRORS = {
  NOT_FOUND: 1,
  UNAUTHORIZED: 2,
  SERVER_ERROR: 3,
  CONNECTION_ERROR: 4,
  CLIENT_ERROR: 5,
};

export const handleError = (error) => {
  if (error.response) {
    //Si hay respuesta, el servidor respondio con un codigo de error.
    if (error.response.status === 401) {
      return { data: null, error: API_ERRORS.UNAUTHORIZED };
    }

    if (error.response.status === 404) {
      return { data: null, error: API_ERRORS.NOT_FOUND };
    }

    if (error.response.status === 500) {
      return { data: null, error: API_ERRORS.SERVER_ERROR };
    }
  }

  if (error.request) {
    //Si no hay respuesta, la peticion fue hecha pero no se obtuvo respuesta.
    return { data: null, error: API_ERRORS.CONNECTION_ERROR };
  }

  //Si no hay respuesta ni peticion, ocurrio un error en el cliente.
  return { data: null, error: API_ERRORS.CLIENT_ERROR };
};

export const getConditionName = (conditionCode) => {
  switch (conditionCode) {
    case "OLV":
      return "Ovo-lacto-vegetariana";
    case "LAV":
      return "Lacto-vegetariana";
    case "OVV":
      return "Ovo-vegetariana";
    case "VEG":
      return "Vegana";
  }
};

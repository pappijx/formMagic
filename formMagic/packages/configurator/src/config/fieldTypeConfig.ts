import type { FieldType } from "@form-magic/form-schema";

interface AccordionConfig {
  available: boolean;
  properties: string[];
}

interface TypeConfig {
  accordions: {
    basicProperties?: AccordionConfig;
    validationRules?: AccordionConfig;
    layoutSettings?: AccordionConfig;
    componentTuning?: AccordionConfig;
    formProperties?: AccordionConfig;
    formLayout?: AccordionConfig;
  };
}

type ConfigMap = {
  [K in FieldType | "form"]: TypeConfig;
};

export const FIELD_TYPE_CONFIG: ConfigMap = {
  form: {
    accordions: {
      formProperties: {
        available: true,
        properties: ["title", "description"],
      },
      formLayout: {
        available: true,
        properties: ["columns", "fieldGap"],
      },
    },
  },

  text: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: [
          "required",
          "minLength",
          "maxLength",
          "pattern",
          "customValidation",
        ],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  email: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  password: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "minLength", "maxLength", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  number: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "min", "max", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  textarea: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "minLength", "maxLength", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  select: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: true,
        properties: ["fieldOptions"],
      },
    },
  },

  radio: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: true,
        properties: ["fieldOptions", "orientation"],
      },
    },
  },

  checkbox: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: true,
        properties: ["fieldOptions", "orientation"],
      },
    },
  },

  date: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  file: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  tel: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "pattern", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  url: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "placeholder", "helpText"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  time: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "name", "helpText", "required"],
      },
      validationRules: {
        available: true,
        properties: ["required", "customValidation"],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan"],
      },
      componentTuning: {
        available: false,
        properties: [],
      },
    },
  },

  container: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ["label", "helpText", "name"],
      },
      validationRules: {
        available: false,
        properties: [],
      },
      layoutSettings: {
        available: true,
        properties: ["columnSpan", "containerColumns", "fieldGap"],
      },
      componentTuning: {
        available: true,
        properties: ["containerSettings"],
      },
    },
  },
};

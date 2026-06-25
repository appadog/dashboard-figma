// 실제 프로젝트 노드 데이터
export const sampleFlowNodes = [
  {
    id: "START_NODE",
    position: { x: 50, y: 250 },
    data: {
      label: "파일 위치 입력",
      type: "start",
      name: "파일 위치 입력",
      node_type: "module",
      role: "start",
      location: "inner",
      containable: true,
      api_keys: [],
      node_info: {
        type: "MODULE",
        ref_id: "START_NODE",
        ref_version: "1.0.0",
        code: "Input",
        title: "파일 위치 입력",
        desc: "",
      },
      api_info: {
        base_url: "",
      },
      module_info: {
        module_path: "app.dtm.input",
        class_name: "Input",
      },
      services: [
        {
          service_name: "input",
          api_method: "",
          function: "input",
          params: [
            {
              required: true,
              key: "tar_path",
              type: "string",
            },
          ],
          result: [
            {
              key: "tar_path",
              type: "string",
            },
          ],
        },
      ],
      selectedServiceKey: "input",
    },
  },
  {
    id: "tar_extractor",
    position: { x: 250, y: 250 },
    data: {
      label: "압축해제",
      type: "process",
      name: "압축해제",
      node_type: "external",
      role: "process",
      location: "outter",
      containable: false,
      api_keys: [],
      node_info: {
        type: "CODE",
        ref_id: "2eebcbdc09a94510",
        ref_version: "v1.0.0",
        code: "STEP1",
        title: "압축해제",
        desc: "DTM3",
      },
      api_info: {
        base_url: "",
      },
      module_info: {
        module_path: "",
        class_name: "",
      },
      services: [
        {
          service_name: "extract",
          api_method: "post",
          function: "/api/v1/extract/get",
          params: [
            {
              required: true,
              key: "tar_path",
              type: "string",
              value: "@START_NODE.input_node.tar_path",
            },
          ],
          result: [
            {
              key: "tif_path",
              type: "str",
            },
            {
              key: "txt_path",
              type: "str",
            },
          ],
        },
      ],
      selectedServiceKey: "extract",
    },
  },
  {
    id: "Conditional_Node",
    position: { x: 450, y: 250 },
    data: {
      label: "분기 처리",
      type: "condition",
      name: "해제된 압축파일의 종류 확인 후 분기 처리",
      node_type: "module",
      role: "condition",
      location: "inner",
      containable: false,
      api_keys: [],
      node_info: {
        type: "MODULE",
        ref_id: "Conditional_Node",
        ref_version: "1.0.0",
        code: "COND1",
        title: "해제된 압축파일의 종류 확인 후 분기 처리",
        desc: "조건 분기 및 변수 조작 노드",
      },
      services: [
        {
          service_name: "evaluate",
          api_method: "",
          function: "evaluate_condition",
          params: [
            {
              required: true,
              key: "branches",
              type: "list",
              values: [
                {
                  key: "if_0",
                  value: {
                    type: "if",
                    logic: "AND",
                    rules: [
                      {
                        refer_type: "indirect",
                        variable: "@tar_extractor.extract.tif_path",
                        operator: "exist",
                      },
                      {
                        refer_type: "indirect",
                        variable: "@tar_extractor.extract.txt_path",
                        operator: "exist",
                      },
                    ],
                    actions: [
                      {
                        action: "execution",
                        value: "aiv_doccls.doccls",
                      },
                    ],
                  },
                },
                {
                  key: "elif_1",
                  value: {
                    type: "elif",
                    logic: "AND",
                    rules: [
                      {
                        refer_type: "indirect",
                        variable: "@tar_extractor.extract.tif_path",
                        operator: "exist",
                      },
                      {
                        refer_type: "indirect",
                        variable: "@tar_extractor.extract.txt_path",
                        operator: "not_exist",
                      },
                    ],
                    actions: [
                      {
                        action: "execution",
                        value: "aiv_doccls.doccls",
                      },
                    ],
                  },
                },
                {
                  key: "elif_2",
                  value: {
                    type: "elif",
                    logic: "AND",
                    rules: [
                      {
                        refer_type: "indirect",
                        variable: "@tar_extractor.extract.tif_path",
                        operator: "not_exist",
                      },
                      {
                        refer_type: "indirect",
                        variable: "@tar_extractor.extract.txt_path",
                        operator: "exist",
                      },
                    ],
                    actions: [
                      {
                        action: "execution",
                        value: "nlp_lc.extr",
                      },
                    ],
                  },
                },
                {
                  key: "else_3",
                  value: {
                    type: "else",
                    actions: [
                      {
                        action: "stop",
                      },
                    ],
                    rules: [],
                  },
                },
              ],
            },
          ],
          result: [
            {
              key: "actions",
              type: "string",
            },
          ],
        },
      ],
      selectedServiceKey: "evaluate",
    },
  },
  {
    id: "aiv_doccls",
    position: { x: 650, y: 150 },
    data: {
      label: "OCR-문서분류",
      type: "processing",
      name: "OCR-문서분류",
      node_type: "external",
      role: "processing",
      location: "outter",
      containable: false,
      api_keys: [],
      node_info: {
        type: "CODE",
        ref_id: "8150d803673e4ebb",
        ref_version: "v1.0.0",
        code: "STEP2",
        title: "OCR-문서분류",
        desc: "DTM3",
      },
      api_info: {
        base_url: "",
      },
      module_info: {
        module_path: "",
        class_name: "",
      },
      services: [
        {
          service_name: "doccls",
          api_method: "post",
          function: "/api/v1/doccls/get",
          params: [
            {
              required: true,
              key: "tif_path",
              type: "string",
              value: "@START_NODE.input.tif_path",
            },
          ],
          result: [
            {
              key: "img_path",
              type: "str",
            },
            {
              key: "doccls_json_path",
              type: "str",
            },
            {
              key: "lc_img_list",
              type: "list",
            },
          ],
        },
      ],
      selectedServiceKey: "doccls",
    },
  },
  {
    id: "aiv_extr",
    position: { x: 850, y: 150 },
    data: {
      label: "내용추출",
      type: "processing",
      name: "Vision - 내용추출",
      node_type: "external",
      role: "processing",
      location: "outter",
      containable: false,
      api_keys: [],
      node_info: {
        type: "CODE",
        ref_id: "8affe1591bee4a03",
        ref_version: "v1.0.0",
        title: "Vision - 내용추출",
        desc: "DTM3",
      },
      api_info: {
        base_url: "",
      },
      module_info: {
        module_path: "",
        class_name: "",
      },
      services: [
        {
          service_name: "extr",
          api_method: "post",
          function: "/api/v1/extr/get",
          params: [
            {
              required: true,
              key: "img_path",
              type: "string",
              value: "@aiv_doccls.doccls.img_path",
            },
            {
              required: true,
              key: "doccls_json_path",
              type: "json",
              value: "@aiv_doccls.doccls.doccls_json_path",
            },
          ],
          result: [
            {
              key: "extr_json_path",
              type: "string",
            },
          ],
        },
      ],
      selectedServiceKey: "extr",
    },
  },
  {
    id: "nlp_lc",
    position: { x: 650, y: 350 },
    data: {
      label: "NLP 내용추출",
      type: "processing",
      name: "NLP 내용추출",
      node_type: "external",
      role: "processing",
      location: "outter",
      containable: false,
      api_keys: [],
      node_info: {
        type: "CODE",
        ref_id: "03c4a8408c844938",
        ref_version: "v1.0.0",
        code: "STEP1",
        title: "NLP 내용추출",
        desc: "DTM3",
      },
      api_info: {
        base_url: "",
      },
      module_info: {
        module_path: "",
        class_name: "",
      },
      services: [
        {
          service_name: "nlp_extr",
          api_method: "post",
          function: "/process/node_f",
          params: [
            {
              required: true,
              key: "img_path_list",
              type: "list",
              value: "@aiv_doccls.doccls.lc_img_list",
            },
            {
              required: true,
              key: "text_path",
              type: "list",
              value: "@tar_extractor.extract.txt_path",
            },
          ],
          result: [
            {
              key: "lc_number",
              type: "str",
            },
            {
              key: "result_path",
              type: "str",
            },
          ],
        },
      ],
      selectedServiceKey: "nlp_extr",
    },
  },
  {
    id: "nlp_aggregator",
    position: { x: 1050, y: 250 },
    data: {
      label: "결과 병합",
      type: "processing",
      name: "VISION & NLP 결과 병합",
      node_type: "external",
      role: "processing",
      location: "outter",
      containable: false,
      api_keys: [],
      node_info: {
        type: "CODE",
        ref_id: "e9b7b91249e548dc",
        ref_version: "v1.0.0",
        code: "STEP1",
        title: "VISION & NLP 결과 병합",
        desc: "DTM3",
      },
      api_info: {
        base_url: "",
      },
      module_info: {
        module_path: "",
        class_name: "",
      },
      services: [
        {
          service_name: "aggregator",
          api_method: "post",
          function: "/api/v1/aggregator",
          params: [
            {
              required: true,
              key: "nlp_lc_path",
              type: "str",
              value: "@nlp_lc.nlp_extr.result_path",
            },
            {
              required: true,
              key: "aiv_img_path",
              type: "str",
              value: "@aiv_converter.etl.save_FEtype_path",
            },
          ],
          result: [
            {
              key: "result_path",
              type: "str",
            },
          ],
        },
      ],
      selectedServiceKey: "aggregator",
    },
  },
  {
    id: "END_NODE",
    position: { x: 1250, y: 250 },
    data: {
      label: "Output",
      type: "end",
      name: "Output",
      node_type: "module",
      role: "output",
      location: "inner",
      containable: true,
      api_keys: [],
      node_info: {
        type: "MODULE",
        ref_id: "END_NODE",
        ref_version: "1.0.0",
        code: "DTM_OUTPUT",
        title: "Output",
        desc: "Output Node",
      },
      api_info: {
        base_url: "",
      },
      module_info: {
        module_path: "app.dtm.output",
        class_name: "Output",
      },
      services: [
        {
          service_name: "output",
          api_method: "",
          function: "output",
          params: [
            {
              required: true,
              key: "result",
              type: "str",
              value: "@nlp_aggregator.aggregator.result_path",
            },
          ],
          result: [
            {
              required: true,
              key: "result",
              type: "string",
            },
          ],
        },
      ],
      selectedServiceKey: "output",
    },
  },
];

export const sampleFlowEdges = [
  {
    id: "e1",
    source: "START_NODE",
    target: "tar_extractor",
    type: "smoothstep",
  },
  {
    id: "e2",
    source: "tar_extractor",
    target: "Conditional_Node",
    type: "smoothstep",
  },
  {
    id: "e3",
    source: "Conditional_Node",
    target: "aiv_doccls",
    type: "smoothstep",
  },
  {
    id: "e4",
    source: "aiv_doccls",
    target: "aiv_extr",
    type: "smoothstep",
  },
  {
    id: "e5",
    source: "Conditional_Node",
    target: "nlp_lc",
    type: "smoothstep",
  },
  {
    id: "e6",
    source: "aiv_extr",
    target: "nlp_aggregator",
    type: "smoothstep",
  },
  {
    id: "e7",
    source: "nlp_lc",
    target: "nlp_aggregator",
    type: "smoothstep",
  },
  {
    id: "e8",
    source: "nlp_aggregator",
    target: "END_NODE",
    type: "smoothstep",
  },
];

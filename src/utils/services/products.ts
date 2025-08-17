interface IProduct {
  id: string;
  name: string;
  description: string;
  images: string[];
}

export interface IWhyChooseItem {
  title: string;
  content: string;
}

export interface ISolutionsProduct {
  id: string;
  name: string;
  descriptionA: string;
  descriptionB: string;
  whyChoose?: IWhyChooseItem[]
  products: IProduct[];
}

export interface ISolutionItem {
  id: string;
  name: string;
  solutions: ISolutionsProduct[];
  descriptionHeader: string;
  description: string;
}

export const SOLUTIONS: ISolutionItem[] = [
  {
    id: "d8c7e3d9-9254-4f6e-b61d-43e3fbd38f76",
    name: "industries",
    solutions: [
      {
        name: "Architectural Glass",
        id: "8cbf3e4e-3205-47ec-9a4a-93a1cd0e1b9c",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
        whyChoose: [
          {
            title: "Custom Steel Fabrication with Precision Engineering",
            content:
              "Our advanced steel fabrication facility combines cutting-edge technology with decades of metallurgical expertise. From complex stainless steel metal fabrication to standard fabricated sheet metal components, we deliver precision-engineered solutions that meet exact specifications while maintaining cost-effectiveness for projects of all scales.",
          },
          {
            title: "Reliable Steel Solutions Supplier with Global Reach",
            content:
              "As a trusted steel solutions supplier, we maintain an extensive inventory of steel pipes, structural steel beams, stainless steel coil, and hot rolled steel coils. Our comprehensive steel supply network ensures consistent availability and competitive pricing, supporting construction and manufacturing projects with reliable delivery schedules worldwide.",
          },
          {
            title:
              "ISO-Certified Steel Manufacturer with International Standards",
            content:
              "Our steel factory operations meet stringent international quality standards, with advanced testing facilities ensuring every coil of steel and structural component exceeds performance expectations. Rigorous quality control processes guarantee consistent results for critical applications in oil & gas and infrastructure sectors.",
          },
          {
            title:
              "Factory-Direct Pricing with Worldwide Steel Export Services ",
            content:
              "Direct steel manufacturer pricing eliminates intermediary costs, delivering up to 30% savings on bulk orders. Our global logistics network provides seamless hot galvanized product delivery and specialized steel export services to over 25 countries, ensuring on-time project completion.",
          },
        ],
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
            name: "Steel Coils",
            description:
              "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "7c8c2162-f63b-4fa4-bb93-21d3f07ac016",
            name: "Steel Fittings",
            description:
              "Connectors and joints used in piping systems to ensure secure and leak-free assembly.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "78b98ec0-58b4-4d82-bfc6-46b86519058c",
            name: "Steel Beams",
            description:
              "Structural elements widely used in construction for support and load distribution.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
      {
        name: "Steel",
        id: "c9c2fc31-d9b2-40db-b5f3-b14904e70a1f",
        descriptionA:
          "Our STEEL product ranges includes <b>steel coils, pipes, and beams</b>, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",

        whyChoose: [
          {
            title: "Custom Steel Fabrication with Precision Engineering",
            content:
              "Our advanced steel fabrication facility combines cutting-edge technology with decades of metallurgical expertise. From complex stainless steel metal fabrication to standard fabricated sheet metal components, we deliver precision-engineered solutions that meet exact specifications while maintaining cost-effectiveness for projects of all scales.",
          },
          {
            title: "Reliable Steel Solutions Supplier with Global Reach",
            content:
              "As a trusted steel solutions supplier, we maintain an extensive inventory of steel pipes, structural steel beams, stainless steel coil, and hot rolled steel coils. Our comprehensive steel supply network ensures consistent availability and competitive pricing, supporting construction and manufacturing projects with reliable delivery schedules worldwide.",
          },
          {
            title:
              "ISO-Certified Steel Manufacturer with International Standards",
            content:
              "Our steel factory operations meet stringent international quality standards, with advanced testing facilities ensuring every coil of steel and structural component exceeds performance expectations. Rigorous quality control processes guarantee consistent results for critical applications in oil & gas and infrastructure sectors.",
          },
          {
            title:
              "Factory-Direct Pricing with Worldwide Steel Export Services ",
            content:
              "Direct steel manufacturer pricing eliminates intermediary costs, delivering up to 30% savings on bulk orders. Our global logistics network provides seamless hot galvanized product delivery and specialized steel export services to over 25 countries, ensuring on-time project completion.",
          },
        ],
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
            name: "Steel Coils",
            description:
              "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "7c8c2162-f63b-4fa4-bb93-21d3f07ac016",
            name: "Steel Fittings",
            description:
              "Connectors and joints used in piping systems to ensure secure and leak-free assembly.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "78b98ec0-58b4-4d82-bfc6-46b86519058c",
            name: "Steel Beams",
            description:
              "Structural elements widely used in construction for support and load distribution.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
      {
        name: "Aluminum",
        id: "74222625-6c02-4cc1-9c5b-d52b28e77083",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",

        whyChoose: [
          {
            title: "Custom Steel Fabrication with Precision Engineering",
            content:
              "Our advanced steel fabrication facility combines cutting-edge technology with decades of metallurgical expertise. From complex stainless steel metal fabrication to standard fabricated sheet metal components, we deliver precision-engineered solutions that meet exact specifications while maintaining cost-effectiveness for projects of all scales.",
          },
          {
            title: "Reliable Steel Solutions Supplier with Global Reach",
            content:
              "As a trusted steel solutions supplier, we maintain an extensive inventory of steel pipes, structural steel beams, stainless steel coil, and hot rolled steel coils. Our comprehensive steel supply network ensures consistent availability and competitive pricing, supporting construction and manufacturing projects with reliable delivery schedules worldwide.",
          },
          {
            title:
              "ISO-Certified Steel Manufacturer with International Standards",
            content:
              "Our steel factory operations meet stringent international quality standards, with advanced testing facilities ensuring every coil of steel and structural component exceeds performance expectations. Rigorous quality control processes guarantee consistent results for critical applications in oil & gas and infrastructure sectors.",
          },
          {
            title:
              "Factory-Direct Pricing with Worldwide Steel Export Services ",
            content:
              "Direct steel manufacturer pricing eliminates intermediary costs, delivering up to 30% savings on bulk orders. Our global logistics network provides seamless hot galvanized product delivery and specialized steel export services to over 25 countries, ensuring on-time project completion.",
          },
        ],
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
            name: "Steel Coils",
            description:
              "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "7c8c2162-f63b-4fa4-bb93-21d3f07ac016",
            name: "Steel Fittings",
            description:
              "Connectors and joints used in piping systems to ensure secure and leak-free assembly.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "78b98ec0-58b4-4d82-bfc6-46b86519058c",
            name: "Steel Beams",
            description:
              "Structural elements widely used in construction for support and load distribution.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
    ],
    descriptionHeader: '"Powering factories, Driving Progress"',
    description:
      "WILL INDUSTRIES offers specialized industrial solutions for manufacturers across a range of industries, including construction, transportation, oil and gas, green energy, mining, and glass and metal transformation.",
  },
  {
    id: "d8c7e3d9-9254-4f6e-b61d-43e3fbd38f76",
    name: "build",
    solutions: [
      {
        name: "Warehouses",
        id: "36e6fc14-5f7a-4f3e-b07f-0e5f7687f1d2",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "7c8c2162-f63b-4fa4-bb93-21d3f07ac016",
            name: "Steel Fittings",
            description:
              "Connectors and joints used in piping systems to ensure secure and leak-free assembly.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "78b98ec0-58b4-4d82-bfc6-46b86519058c",
            name: "Steel Beams",
            description:
              "Structural elements widely used in construction for support and load distribution.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
      {
        name: "Aluminum Doors and Windows",
        id: "89a4b69c-3777-4bb1-88d6-0d9379d0b7a5",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
            name: "Steel Coils",
            description:
              "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "7c8c2162-f63b-4fa4-bb93-21d3f07ac016",
            name: "Steel Fittings",
            description:
              "Connectors and joints used in piping systems to ensure secure and leak-free assembly.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "78b98ec0-58b4-4d82-bfc6-46b86519058c",
            name: "Steel Beams",
            description:
              "Structural elements widely used in construction for support and load distribution.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
      {
        name: "Aluminum Formworks",
        id: "bb689de6-7541-4877-9e67-e84a71f8e0a8",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
            name: "Steel Coils",
            description:
              "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "7c8c2162-f63b-4fa4-bb93-21d3f07ac016",
            name: "Steel Fittings",
            description:
              "Connectors and joints used in piping systems to ensure secure and leak-free assembly.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "78b98ec0-58b4-4d82-bfc6-46b86519058c",
            name: "Steel Beams",
            description:
              "Structural elements widely used in construction for support and load distribution.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
      {
        name: "Scaffolders",
        id: "1261b3a9-5f12-466d-9bc2-1a6a3cc1a382",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
            name: "Steel Coils",
            description:
              "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "7c8c2162-f63b-4fa4-bb93-21d3f07ac016",
            name: "Steel Fittings",
            description:
              "Connectors and joints used in piping systems to ensure secure and leak-free assembly.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "78b98ec0-58b4-4d82-bfc6-46b86519058c",
            name: "Steel Beams",
            description:
              "Structural elements widely used in construction for support and load distribution.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
      {
        name: "Greenhouses",
        id: "80dc4a91-2532-4e75-b05c-7e376c1e4e7e",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
    ],
    descriptionHeader: '"Powering factories, Driving Progress"',
    description:
      "WILL INDUSTRIES offers specialized industrial solutions for manufacturers across a range of industries, including construction, transportation, oil and gas, green energy, mining, and glass and metal transformation.",
  },
  {
    id: "d8c7e3d9-9254-4f6e-b61d-43e3fbd38f76",
    name: "homes",
    solutions: [
      {
        name: "accusantium. Est totam officiis ut nemo sunt ex corporis nihil ad illum galisum",
        id: "ea4d1264-5f89-4701-a8a5-2193d2c4641a",
        descriptionA:
          "Our STEEL product ranges includes steel coils, pipes, and beams, designed to meet stringent load-bearing and corrosion resistance requirements according to European, American or Chinese standards. Ideal for construction industry, oil and gas infrastructure, and manufacturing, our steel is certified, tested, and traceable—ensuring structural integrity and reliability at scale.",
        descriptionB:
          "Id corporis magni et consequatur harum 33 harum accusamus et quas autem. Ut quis nulla quo consequatur ipsam ea provident quam qui adipisci voluptatem hic aperiam dignissimos. Non blanditiis suscipit nam suscipit itaque qui optio sequi aut possimus unde id eligendi quia ut asperiores omnis?",
        products: [
          {
            id: "c3f2b546-cf45-4d1d-8fc2-11890f229c25",
            name: "Steel Pipes",
            description:
              "Durable cylindrical tubes used for fluid transport, construction, and structural applications.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
          {
            id: "dc312a13-dff7-4cd6-b8b8-61cb8fe407a9",
            name: "Steel Coils",
            description:
              "Hot or cold-rolled steel wound into rolls, ideal for manufacturing and fabrication.",
            images: [
              "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg",
              "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
              "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
              "https://images.pexels.com/photos/34950/pexels-photo.jpg",
            ],
          },
        ],
      },
    ],
    descriptionHeader: '"Powering factories, Driving Progress"',
    description:
      "WILL INDUSTRIES offers specialized industrial solutions for manufacturers across a range of industries, including construction, transportation, oil and gas, green energy, mining, and glass and metal transformation.",
  },
];

export const findProductById = (id: string): ISolutionsProduct | null | undefined => {
  const allProducts = [];
  for (const i in SOLUTIONS) {
    for (const ii in SOLUTIONS[i].solutions) {
      allProducts.push(SOLUTIONS[i].solutions[ii]);
    }
  }
  const product = allProducts.find((p) => p.id === id);
  return product;
};

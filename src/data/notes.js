// export const subjects = [
//   {
//     id: 1,
//     name: "Core Java",
//     icon: "☕",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `java_${String(i + 1).padStart(2, "0")}`,
//       file: `java_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 2,
//     name: "Java 8 Features",
//     icon: "🚀",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `java8_${String(i + 1).padStart(2, "0")}`,
//       file: `java8_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 3,
//     name: "JDBC",
//     icon: "🔌",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `jdbc_${String(i + 1).padStart(2, "0")}`,
//       file: `jdbc_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 4,
//     name: "Servlet",
//     icon: "🌐",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `servlet_${String(i + 1).padStart(2, "0")}`,
//       file: `servlet_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 5,
//     name: "Spring Core",
//     icon: "🌱",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `springcore_${String(i + 1).padStart(2, "0")}`,
//       file: `springcore_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 6,
//     name: "Spring MVC",
//     icon: "🍃",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `springmvc_${String(i + 1).padStart(2, "0")}`,
//       file: `springmvc_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 7,
//     name: "Spring Boot",
//     icon: "⚡",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `springboot_${String(i + 1).padStart(2, "0")}`,
//       file: `springboot_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 8,
//     name: "Hibernate",
//     icon: "🗄️",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `hibernate_${String(i + 1).padStart(2, "0")}`,
//       file: `hibernate_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 9,
//     name: "JavaScript",
//     icon: "📜",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `javascript_${String(i + 1).padStart(2, "0")}`,
//       file: `javascript_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 10,
//     name: "React JS",
//     icon: "⚛️",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `react_${String(i + 1).padStart(2, "0")}`,
//       file: `react_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 11,
//     name: "SQL",
//     icon: "💾",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `sql_${String(i + 1).padStart(2, "0")}`,
//       file: `sql_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   },

//   {
//     id: 12,
//     name: "PLSQL",
//     icon: "📊",
//     topics: Array.from({ length: 15 }, (_, i) => ({
//       title: `plsql_${String(i + 1).padStart(2, "0")}`,
//       file: `plsql_${String(i + 1).padStart(2, "0")}.html`
//     }))
//   }
// ];



export const subjects = [

  // ===========================
// SERVLET
// ===========================
{
  id: 1,
  name: "Servlet",
  icon: "🌐",
  topics: [
    { title: "Servlet Notes", file: "/servlet/part_01.html" },
    // { title: "Introduction", file: "/servlet/part_02.html" },
    { title: "Request & Response", file: "/servlet/part_03.html" },
    { title: "Servlet Container & Life Cycle", file: "/servlet/part_04.html" },
    { title: "Ways to Create a Servlet", file: "/servlet/part_05.html" },
    { title: "web.xml & @WebServlet", file: "/servlet/part_06.html" },
    { title: "Query Parameters & Welcome Files", file: "/servlet/part_07.html" },
    { title: "load-on-startup & Servlet Loading", file: "/servlet/part_08.html" },
    { title: "PrintWriter in Servlets", file: "/servlet/part_09.html" },
    { title: "RequestDispatcher", file: "/servlet/part_10.html" },
    { title: "Login Project (RequestDispatcher)", file: "/servlet/part_11.html" }
  ]
},

// ===========================
// SPRING CORE
// ===========================
{
  id: 2,
  name: "Spring Core",
  icon: "🌱",
  topics: [
    { title: "Spring Framework Introduction", file: "/spring-core/part_01.html" },
    { title: "IoC (Inversion of Control)", file: "/spring-core/part_02.html" },
    { title: "IoC Container Types", file: "/spring-core/part_03.html" },
    { title: "XML Configuration Project", file: "/spring-core/part_04.html" },
    { title: "Dependency Injection (DI)", file: "/spring-core/part_05.html" },
    { title: "Bean Life Cycle", file: "/spring-core/part_06.html" },
    { title: "Spring Annotations", file: "/spring-core/part_07.html" },
    { title: "Bean Scope", file: "/spring-core/part_08.html" },
    { title: "Spring Expression Language (SpEL)", file: "/spring-core/part_09.html" }
  ]
},

  // ===========================
  // JDBC
  // ===========================
  {
    id: 3,
    name: "JDBC",
    icon: "🗄️",
    topics: [
      { title: "Introduction", file: "/jdbc/part_01_introduction.html" },
      { title: "Insertion Of Records", file: "/jdbc/part_02_Statement.html" },
      { title: "Statement", file: "/jdbc/part_03_prepared.html" },
      { title: "Prepared Statement", file: "/jdbc/part_04_storedProcedure.html" },
      { title: "Stored Procedures", file: "/jdbc/part_05_exception.html" },
      { title: "Exception Handling", file: "/jdbc/part_06.html" },
      { title: "Connection Pool", file: "/jdbc/part_07_connectionpool.html" }
    ]
  },

  // ===========================
  // HIBERNATE
  // ===========================
  {
    id: 4,
    name: "Hibernate",
    icon: "🛠️",
    topics: [
      { title: "Introduction", file: "/hibernate/part_01_introduction.html" },
      { title: "ORM", file: "/hibernate/part_02_Orm.html" },
      { title: "JPA", file: "/hibernate/part_03_jpa.html" },
      { title: "Life Cycle", file: "/hibernate/part_04_lifeCycle.html" },
      { title: "Persistence", file: "/hibernate/part_05_Persistence.html" },
      { title: "Entity Class", file: "/hibernate/part_06_entityclass.html" },
      { title: "Annotations", file: "/hibernate/part_07_Annotation.html" },
      { title: "Caching", file: "/hibernate/part_08_caching.html" },
      { title: "HQL", file: "/hibernate/part_09_Hibernate_jpa_crud.html" },
      { title: "Criteria API", file: "/hibernate/part_10_Hibernate_structure.html" },
      { title: "1 to 1", file: "/hibernate/part_11_1_to_1.html" },
      { title: "1 to m Mapping", file: "/hibernate/part_12_1_to_m.html" },
      { title: "m to 1", file: "/hibernate/part_13_Hibernate_M_1.html" },
      { title: "m to m", file: "/hibernate/part_14_Hibernate_M_M.html" },
      { title: "Bidirectional 1 to 1", file: "/hibernate/part_15_bi_1_to_1.html" },

    ]
  },

  // ===========================
  // PLSQL
  // ===========================
  {
    id: 5,
    name: "PLSQL",
    icon: "📊",
    topics: [
      { title: "Introduction", file: "/plsql/plsql_part1.html" },
      { title: "Variables & Datatypes", file: "/plsql/plsql_part2_variables_datatypes.html" },
      { title: "Anchored Datatypes", file: "/plsql/plsql_part3_anchored_datatypes.html" },
      { title: "Conditional Statements", file: "/plsql/plsql_part4_conditional_statements.html" },
      { title: "Loops", file: "/plsql/plsql_part5_loops.html" },
      { title: "Cursors", file: "/plsql/plsql_part6_cursors_cards.html" },
      { title: "Exceptions", file: "/plsql/plsql_part7_exceptions.html" },
      { title: "Stored Procedures", file: "/plsql/plsql_part8_stored_procedures.html" },
      { title: "Functions", file: "/plsql/plsql_part9_functions.html" },
      { title: "Triggers", file: "/plsql/plsql_part10_triggers.html" },
      { title: "Sequences", file: "/plsql/plsql_part11_sequences.html" },
      { title: "Indexes", file: "/plsql/plsql_part12_index.html" }
    ]
  },

  // ===========================
  // JAVA 8 FEATURES
  // ===========================
  {
    id: 6,
    name: "Java 8 Features",
    icon: "☕",
    topics: [
      { title: "Functional Interface", file: "/java-8-features/FUNCTIONAL_INTERFACE_METHODS.html" },
      { title: "Higher Order Function", file: "/java-8-features/HIGH_ORDERED_FUNCTION.html" },
      { title: "Lambda Expressions", file: "/java-8-features/LAMBDA_EXPRESSIONS.html" },
      { title: "Method Reference", file: "/java-8-features/METHOD_REFERENCE.html" },
      { title: "Stream API", file: "/java-8-features/STREAM_API.html" },
      { title: "Multithreading", file: "/java-8-features/MUTILTHREADING.html" }
    ]
  },

  // ===========================
  // JAVASCRIPT
  // ===========================
  {
    id: 7,
    name: "JavaScript",
    slug: "javascript",
    icon: "🟨",
    topics: [
        {
            title: "Introduction",
            file: "/js/js_intro_notes.html"
        },
        {
            title: "Data Types",
            file: "/js/js_data_types_notes.html"
        },
        {
            title: "Variables",
            file: "/js/js_variables_notes.html"
        },
        {
            title: "Hoisting",
            file: "/js/js_hoisting_notes.html"
        },
        {
            title: "Functions",
            file: "/js/js_functions_complete_notes.html"
        },
        {
            title: "Arrays",
            file: "/js/js_arrays_complete_notes.html"
        },
        {
            title: "Strings",
            file: "/js/js_strings_complete_notes.html"
        },
        {
            title: "Objects",
            file: "/js/js_objects_complete_notes.html"
        },
        {
            title: "Asynchronous JavaScript",
            file: "/js/js_async_complete_notes.html"
        },
        {
            title: "Promises & Async andAwait",
            file: "/js/js_promises_async_notes.html"
        },
        {
            title: "DOM",
            file: "/js/js_dom_complete_notes.html"
        },
        {
            title: "Events",
            file: "/js/js_events_complete_notes.html"
        },
        {
            title: "ES6 Features",
            file: "/js/es6_notes.html"
        }
    ]
},

  // ===========================
  // REACT
  // ===========================
 {
  id: 8,
  name: "React",
  icon: "⚛️",
  topics: [
    {
      title: "Introduction",
      file: "/react/part_01_introduction.html"
    },
    {
      title: "Components",
      file: "/react/part_02_components.html"
    },
    {
      title: "State",
      file: "/react/part_03_state.html"
    },
    {
      title: "Function Based Components",
      file: "/react/part_04_FBC.html"
    },
    {
      title: "Hooks",
      file: "/react/part_05_hooks.html"
    },
    {
      title: "Props",
      file: "/react/part_06_props.html"
    },
    {
      title: "Context API",
      file: "/react/part_07_contextApi.html"
    },
    {
      title: "Lifecycle",
      file: "/react/part_08_lifecycle.html"
    },
    {
      title: "useEffect",
      file: "/react/part_09_useEffect.html"
    },
    {
      title: "React Router",
      file: "/react/part_10_react_routing.html"
    },
    {
      title: "CSS in React",
      file: "/react/part_11_css.html"
    },
    {
      title: "useCallback",
      file: "/react/part_12_useCallback.html"
    },
    {
      title: "Event Handling",
      file: "/react/part_13_eventHandling.html"
    },
    {
      title: "Forms",
      file: "/react/part_14_form.html"
    },
    {
      title: "useRef",
      file: "/react/part_15_userRafe.html"
    },
    {
      title: "useMemo",
      file: "/react/react_16_userMemo.html"
    }
  ]
},

  // ===========================
  // SPRING MVC
  // ===========================
  // {
  //   id: 9,
  //   name: "Spring MVC",
  //   icon: "🌿",
  //   topics: Array.from({ length: 15 }, (_, i) => ({
  //     title: `part_${String(i + 1).padStart(2, "0")}`,
  //     file: `/spring-mvc/part_${String(i + 1).padStart(2, "0")}.html`
  //   }))
  // },

    {
    id: 9,
    name: "Spring MVC",
    icon: "🌿",
    topics: [
      { title: "Introduction", file: "/spring-mvc/mvc_01.html" },
      { title: "DispatcherServlet", file: "/spring-mvc/mvc_02.html" },   
    ]
    } ,

  // ===========================
  // SPRING BOOT
  // ===========================
  
  {
    id: 10,
    name: "Spring Boot",
    icon: "⚡",
    topics: [
      { title: "Introduction", file: "/spring-boot/boot_01.html" },
      { title: "Spring Boot Starter", file: "/spring-boot/boot_02.html" },
      { title: "Spring Boot Auto Configuration", file: "/spring-boot/boot_03.html" },
      { title: "Spring Boot Annotations", file: "/spring-boot/boot_04.html" },
      { title: "Spring Boot Properties", file: "/spring-boot/boot_05.html" },
      { title: "Spring Boot Actuator", file: "/spring-boot/boot_06.html" },
      
    ]
  }

];


const subject = [
  { name: "Java",      icon: "☕", color: "#f97316", topicCount: 12 },
  { name: "React",     icon: "⚛️", color: "#22d3ee", topicCount: 8  },
  { name: "SQL",       icon: "🗄️", color: "#a78bfa", topicCount: 10 },
  { name: "Spring",    icon: "🌱", color: "#4ade80", topicCount: 7  },
  { name: "Hibernate", icon: "🔁", color: "#fb923c", topicCount: 5  },
];
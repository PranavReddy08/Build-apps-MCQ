import React, { useState } from 'react';
import { FileDown, CheckCircle, Circle } from 'lucide-react';

const SAPBuildMCQ = () => {
  const [showAnswers, setShowAnswers] = useState(false);

  const questions = [
    // Basic Level
    {
      level: "Basic",
      q: "What is SAP Build Apps primarily used for?",
      options: ["Database management", "No-code/low-code application development", "Server configuration", "Network security"],
      answer: 1,
      explanation: "SAP Build Apps is a no-code/low-code platform that enables users to build applications without extensive programming knowledge."
    },
    {
      level: "Basic",
      q: "Which company originally developed the platform that became SAP Build Apps?",
      options: ["Microsoft", "Oracle", "AppGyver", "Salesforce"],
      answer: 2,
      explanation: "SAP acquired AppGyver in 2021, which later became the foundation for SAP Build Apps."
    },
    {
      level: "Basic",
      q: "What type of applications can you create with SAP Build Apps?",
      options: ["Only web applications", "Only mobile applications", "Both web and mobile applications", "Only desktop applications"],
      answer: 2,
      explanation: "SAP Build Apps supports creating both web and mobile applications from a single project."
    },
    {
      level: "Basic",
      q: "What is the main interface used to design applications in SAP Build Apps?",
      options: ["Code Editor", "Composer Pro", "SQL Workbench", "Terminal"],
      answer: 1,
      explanation: "Composer Pro is the visual development environment where you design and build your applications."
    },
    {
      level: "Basic",
      q: "What are the basic building blocks of a page in SAP Build Apps?",
      options: ["Tables", "Components", "Classes", "Functions"],
      answer: 1,
      explanation: "Components are the fundamental building blocks used to construct user interfaces in SAP Build Apps."
    },
    {
      level: "Basic",
      q: "Which panel in Composer Pro is used to add components to your application?",
      options: ["Properties panel", "Component Market", "Logic Canvas", "Variables panel"],
      answer: 1,
      explanation: "The Component Market (or Component Library) contains all available components that can be added to your pages."
    },
    {
      level: "Basic",
      q: "What is a 'page' in SAP Build Apps?",
      options: ["A database table", "A screen or view in your application", "A server endpoint", "A configuration file"],
      answer: 1,
      explanation: "A page represents a single screen or view in your application, similar to pages in a website."
    },
    {
      level: "Basic",
      q: "Which of the following is NOT a default component category in SAP Build Apps?",
      options: ["Basic", "Lists", "Blockchain", "Forms"],
      answer: 2,
      explanation: "SAP Build Apps includes Basic, Lists, and Forms categories, but not Blockchain-specific components by default."
    },
    {
      level: "Basic",
      q: "What is the purpose of the Properties panel?",
      options: ["To write code", "To configure component attributes and styling", "To create databases", "To deploy applications"],
      answer: 1,
      explanation: "The Properties panel allows you to configure various attributes, styling, and behavior of selected components."
    },
    {
      level: "Basic",
      q: "How do you preview your application during development?",
      options: ["Only by publishing it", "Using the Preview app or web preview", "Through email", "By exporting to PDF"],
      answer: 1,
      explanation: "SAP Build Apps provides a Preview app for mobile and web preview functionality to test your application during development."
    },
    {
      level: "Basic",
      q: "What file format does SAP Build Apps use to store application data locally during development?",
      options: ["XML", "CSV", "JSON", "SQL"],
      answer: 2,
      explanation: "JSON (JavaScript Object Notation) is used extensively in SAP Build Apps for data storage and configuration."
    },
    {
      level: "Basic",
      q: "Which component would you use to display text in your application?",
      options: ["Input field", "Text component", "Button", "Container"],
      answer: 1,
      explanation: "The Text component is specifically designed to display static or dynamic text content."
    },
    {
      level: "Basic",
      q: "What is the primary purpose of a Container component?",
      options: ["To store database records", "To group and organize other components", "To create animations", "To manage user authentication"],
      answer: 1,
      explanation: "Container components are used to group, organize, and apply layout styling to multiple child components."
    },
    {
      level: "Basic",
      q: "Which component allows users to enter data?",
      options: ["Text component", "Image component", "Input field", "Icon"],
      answer: 2,
      explanation: "Input field components enable users to enter and submit data in forms and interactive interfaces."
    },
    {
      level: "Basic",
      q: "What does SAP Build Apps use to connect to backend systems?",
      options: ["USB cables", "Data resources and integrations", "Bluetooth", "Infrared"],
      answer: 1,
      explanation: "Data resources and integrations provide the connection mechanisms to backend systems and external APIs."
    },
    
    // Intermediate Level
    {
      level: "Intermediate",
      q: "What are Variables used for in SAP Build Apps?",
      options: ["Only for storing text", "To store and manage data within the application", "To create visual designs", "To compile code"],
      answer: 1,
      explanation: "Variables store and manage various types of data throughout the application lifecycle."
    },
    {
      level: "Intermediate",
      q: "Which type of variable is accessible across all pages in an application?",
      options: ["Page variable", "App variable", "Component variable", "Local variable"],
      answer: 1,
      explanation: "App variables are global and can be accessed from any page within the application."
    },
    {
      level: "Intermediate",
      q: "What is the Logic Canvas used for?",
      options: ["Designing page layouts", "Creating visual logic flows and defining application behavior", "Writing SQL queries", "Managing user permissions"],
      answer: 1,
      explanation: "The Logic Canvas is where you create visual logic flows using nodes to define your application's behavior and interactions."
    },
    {
      level: "Intermediate",
      q: "Which logic node would you use to navigate from one page to another?",
      options: ["Set page variable", "Open page", "Close page", "Navigate back"],
      answer: 1,
      explanation: "The 'Open page' flow function is used to navigate to a different page in your application."
    },
    {
      level: "Intermediate",
      q: "What is a Data Variable used for?",
      options: ["Storing static text", "Connecting to and storing data from a data resource", "Creating animations", "Managing user sessions"],
      answer: 1,
      explanation: "Data variables automatically connect to data resources and handle data fetching, storage, and synchronization."
    },
    {
      level: "Intermediate",
      q: "Which flow function would you use to make an HTTP request?",
      options: ["Navigate", "HTTP request", "Alert", "Set variable"],
      answer: 1,
      explanation: "The HTTP request flow function enables you to make custom API calls to external services."
    },
    {
      level: "Intermediate",
      q: "What is data binding in SAP Build Apps?",
      options: ["Connecting two databases", "Linking component properties to variables or formulas", "Encrypting data", "Compressing files"],
      answer: 1,
      explanation: "Data binding creates dynamic connections between component properties and data sources like variables or formulas."
    },
    {
      level: "Intermediate",
      q: "What symbol indicates a property is data-bound?",
      options: ["#", "$", "X", "@"],
      answer: 2,
      explanation: "An 'X' symbol appears next to properties that have data binding configured."
    },
    {
      level: "Intermediate",
      q: "Which of the following is a valid data resource type?",
      options: ["SAP BTP destinations", "Printer queues", "Audio files", "Video streams"],
      answer: 0,
      explanation: "SAP BTP destinations are a standard way to connect to backend services in SAP Build Apps."
    },
    {
      level: "Intermediate",
      q: "What is the purpose of the Formula editor?",
      options: ["To write mathematical equations only", "To create dynamic expressions and transformations for data", "To format text styling", "To configure network settings"],
      answer: 1,
      explanation: "The Formula editor allows you to create complex expressions, data transformations, and dynamic calculations."
    },
    {
      level: "Intermediate",
      q: "Which formula function would you use to combine two text strings?",
      options: ["JOIN()", "CONCAT()", "MERGE()", "ADD()"],
      answer: 1,
      explanation: "The CONCAT() function is used to concatenate multiple text strings together."
    },
    {
      level: "Intermediate",
      q: "What is a Theme in SAP Build Apps?",
      options: ["A database schema", "A collection of styling definitions for consistent design", "A type of variable", "A security protocol"],
      answer: 1,
      explanation: "Themes define consistent styling, colors, fonts, and design elements across your entire application."
    },
    {
      level: "Intermediate",
      q: "Which event trigger fires when a page is opened?",
      options: ["Page mounted", "Component tap", "Page loaded", "App started"],
      answer: 0,
      explanation: "The 'Page mounted' event triggers when a page is initialized and displayed."
    },
    {
      level: "Intermediate",
      q: "What is the purpose of the Delay flow function?",
      options: ["To slow down the internet", "To pause logic execution for a specified time", "To compress images", "To reduce app size"],
      answer: 1,
      explanation: "The Delay function pauses the execution of a logic flow for a specified duration in milliseconds."
    },
    {
      level: "Intermediate",
      q: "How can you display a list of items from a data source?",
      options: ["Using multiple Text components", "Using a Repeat with component", "Using only containers", "Lists cannot be displayed"],
      answer: 1,
      explanation: "The 'Repeat with' functionality allows you to repeat components dynamically based on a data collection."
    },
    {
      level: "Intermediate",
      q: "What does the 'Repeat with' function do?",
      options: ["Duplicates pages", "Repeats logic flows indefinitely", "Creates multiple instances of a component based on a data collection", "Backs up data"],
      answer: 2,
      explanation: "Repeat with creates multiple component instances automatically from an array or list of data."
    },
    {
      level: "Intermediate",
      q: "Which authentication method can SAP Build Apps integrate with?",
      options: ["Only basic authentication", "SAP BTP authentication services and various OAuth providers", "No authentication is supported", "Only facial recognition"],
      answer: 1,
      explanation: "SAP Build Apps supports SAP BTP authentication services, OAuth, and various other authentication methods."
    },
    {
      level: "Intermediate",
      q: "What is a schema in the context of data resources?",
      options: ["A visual design template", "The structure and data types of the data resource", "A security certificate", "A deployment configuration"],
      answer: 1,
      explanation: "A schema defines the structure, fields, and data types of a data resource."
    },
    {
      level: "Intermediate",
      q: "How do you pass data from one page to another?",
      options: ["Using email", "Through page parameters", "Data cannot be passed between pages", "Using clipboard only"],
      answer: 1,
      explanation: "Page parameters allow you to pass data when navigating between pages."
    },
    {
      level: "Intermediate",
      q: "What is the purpose of the Alert flow function?",
      options: ["To send emergency notifications", "To display a popup message to the user", "To log errors", "To trigger alarms"],
      answer: 1,
      explanation: "The Alert flow function displays a dialog box with a message to inform the user."
    },
    
    // Advanced Level
    {
      level: "Advanced",
      q: "What is the difference between client-side and server-side logic?",
      options: ["There is no difference", "Client-side runs in the browser/app; server-side runs on backend servers", "Client-side is faster but less secure", "Server-side cannot access data"],
      answer: 1,
      explanation: "Client-side logic executes in the user's browser or app, while server-side logic runs on backend servers for security and processing."
    },
    {
      level: "Advanced",
      q: "How can you implement conditional logic in SAP Build Apps?",
      options: ["Only through external APIs", "Using If condition flow function and formula conditions", "Conditional logic is not supported", "Only through custom code"],
      answer: 1,
      explanation: "The If condition flow function and conditional formulas enable branching logic based on conditions."
    },
    {
      level: "Advanced",
      q: "What is the purpose of the Get record flow function?",
      options: ["To play audio recordings", "To retrieve a single record from a data resource by ID", "To capture screenshots", "To record user actions"],
      answer: 1,
      explanation: "Get record retrieves a specific record from a data resource using a unique identifier."
    },
    {
      level: "Advanced",
      q: "Which flow function would you use to iterate through a list?",
      options: ["For each", "While loop", "Repeat forever", "Loop until"],
      answer: 0,
      explanation: "The For each flow function iterates through each item in a list or array."
    },
    {
      level: "Advanced",
      q: "What is the recommended way to handle errors in logic flows?",
      options: ["Ignore them", "Using error handling outputs on flow functions and conditional logic", "Restart the application", "Delete the page"],
      answer: 1,
      explanation: "Flow functions have error outputs that can be connected to error handling logic for proper error management."
    },
    {
      level: "Advanced",
      q: "How can you optimize application performance with large datasets?",
      options: ["Load all data at once", "Use pagination, filtering, and lazy loading techniques", "Store everything in app variables", "Avoid using data resources"],
      answer: 1,
      explanation: "Pagination, filtering, and lazy loading reduce initial load time and memory usage with large datasets."
    },
    {
      level: "Advanced",
      q: "What is the purpose of the Scan QR/Barcode component?",
      options: ["To create QR codes", "To read and decode QR codes or barcodes", "To encrypt data", "To compress images"],
      answer: 1,
      explanation: "The Scan QR/Barcode component uses device camera to read and decode QR codes and barcodes."
    },
    {
      level: "Advanced",
      q: "How can you implement device-specific features like camera or GPS?",
      options: ["Through native device plugins and components", "Device features are not accessible", "Only on iOS devices", "Through email integration"],
      answer: 0,
      explanation: "SAP Build Apps provides native device plugins and components to access device features."
    },
    {
      level: "Advanced",
      q: "What is the best practice for managing sensitive data like API keys?",
      options: ["Hard-code them in formulas", "Store in environment variables or secure backend services", "Share them in comments", "Display them on screen"],
      answer: 1,
      explanation: "Sensitive data should be stored in environment variables or backend services, never hard-coded in the application."
    },
    {
      level: "Advanced",
      q: "How can you version control your SAP Build Apps projects?",
      options: ["Version control is not possible", "Manual backups only", "Using built-in version history and exporting/importing projects", "Through Git integration only"],
      answer: 2,
      explanation: "SAP Build Apps includes version history features and allows exporting/importing for version control."
    },
    {
      level: "Advanced",
      q: "What is the purpose of Custom Components?",
      options: ["To delete default components", "To create reusable component compositions with specific functionality", "To customize the IDE", "To modify SAP backend code"],
      answer: 1,
      explanation: "Custom Components allow you to create reusable, encapsulated UI elements with specific functionality."
    },
    {
      level: "Advanced",
      q: "How can you integrate SAP Build Apps with SAP S/4HANA?",
      options: ["Direct database connection", "Through OData services and SAP BTP destinations", "Email gateway", "Integration is not possible"],
      answer: 1,
      explanation: "SAP S/4HANA integration is achieved through OData services exposed via SAP BTP destinations."
    },
    {
      level: "Advanced",
      q: "What is the role of the BTP (Business Technology Platform) in SAP Build Apps?",
      options: ["It provides development IDE only", "It provides hosting, authentication, integrations, and data services", "It's optional and not related", "It only handles billing"],
      answer: 1,
      explanation: "SAP BTP provides the infrastructure for hosting, authentication, integrations, and various services for SAP Build Apps."
    },
    {
      level: "Advanced",
      q: "How can you implement offline capabilities in mobile apps?",
      options: ["Offline mode is automatic", "Using local storage mechanisms and sync strategies with on-device database", "Offline capabilities are not supported", "By downloading the entire backend"],
      answer: 1,
      explanation: "Offline capabilities require implementing local storage and synchronization strategies for data persistence."
    },
    {
      level: "Advanced",
      q: "What is the recommended approach for complex business logic that can't be implemented in the visual logic?",
      options: ["Don't implement it", "Create custom JavaScript flow functions or use backend services", "Rebuild the entire application in traditional code", "Request SAP to add new features"],
      answer: 1,
      explanation: "Complex logic can be implemented using custom JavaScript flow functions or delegated to backend services."
    }
  ];

  const generatePDF = () => {
    const printWindow = window.open('', '', 'height=800,width=800');
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>SAP Build Apps - 50 MCQ Questions</title>
        <style>
          @media print {
            @page { margin: 1cm; }
            body { margin: 0; }
            .page-break { page-break-before: always; }
          }
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            padding: 20px;
            max-width: 800px;
            margin: 0 auto;
          }
          h1 {
            color: #0070f2;
            text-align: center;
            border-bottom: 3px solid #0070f2;
            padding-bottom: 10px;
            margin-bottom: 30px;
          }
          h2 {
            color: #0070f2;
            margin-top: 30px;
            border-bottom: 2px solid #e0e0e0;
            padding-bottom: 5px;
          }
          .question {
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-left: 4px solid #0070f2;
          }
          .question-number {
            font-weight: bold;
            color: #0070f2;
          }
          .options {
            margin: 10px 0;
            padding-left: 20px;
          }
          .option {
            margin: 5px 0;
          }
          .answer {
            margin-top: 10px;
            padding: 10px;
            background: #e8f5e9;
            border-left: 4px solid #4caf50;
          }
          .answer-label {
            font-weight: bold;
            color: #2e7d32;
          }
          .explanation {
            color: #555;
            font-style: italic;
            margin-top: 5px;
          }
          .footer {
            margin-top: 50px;
            text-align: center;
            color: #666;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <h1>SAP Build Apps<br/>50 Multiple Choice Questions</h1>
        <p style="text-align: center; color: #666;">From Basic to Advanced Level - Covering All Topics</p>
        
        ${['Basic', 'Intermediate', 'Advanced'].map(level => {
          const levelQuestions = questions.filter(q => q.level === level);
          return `
            <div class="${level !== 'Basic' ? 'page-break' : ''}">
              <h2>${level} Level Questions</h2>
              ${levelQuestions.map((q, idx) => {
                const qNum = questions.indexOf(q) + 1;
                return `
                  <div class="question">
                    <div class="question-number">Question ${qNum}:</div>
                    <div><strong>${q.q}</strong></div>
                    <div class="options">
                      ${q.options.map((opt, i) => `
                        <div class="option">${String.fromCharCode(97 + i)}) ${opt}</div>
                      `).join('')}
                    </div>
                    <div class="answer">
                      <span class="answer-label">Answer:</span> ${String.fromCharCode(97 + q.answer)}) ${q.options[q.answer]}
                      <div class="explanation"><strong>Explanation:</strong> ${q.explanation}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }).join('')}
        
        <div class="footer">
          <p>© SAP Build Apps - MCQ Assessment</p>
          <p>Generated on ${new Date().toLocaleDateString()}</p>
        </div>
      </body>
      </html>
    `;
    
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">SAP Build Apps - 50 MCQ Questions</h1>
          <p className="text-gray-600 mb-4">Complete assessment covering Basic to Advanced topics</p>
          
          <div className="flex gap-4 mb-6">
            <button
              onClick={generatePDF}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FileDown size={20} />
              Download PDF
            </button>
            
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              {showAnswers ? <Circle size={20} /> : <CheckCircle size={20} />}
              {showAnswers ? 'Hide Answers' : 'Show Answers'}
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">15</div>
              <div className="text-sm text-gray-600">Basic</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">20</div>
              <div className="text-sm text-gray-600">Intermediate</div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-red-600">15</div>
              <div className="text-sm text-gray-600">Advanced</div>
            </div>
          </div>
        </div>

        {['Basic', 'Intermediate', 'Advanced'].map(level => {
          const levelQuestions = questions.filter(q => q.level === level);
          const levelColor = level === 'Basic' ? 'green' : level === 'Intermediate' ? 'yellow' : 'red';
          
          return (
            <div key={level} className="mb-8">
              <h2 className={`text-2xl font-bold mb-4 text-${levelColor}-600`}>{level} Level</h2>
              
              {levelQuestions.map((q, idx) => {
                const qNum = questions.indexOf(q) + 1;
                return (
                  <div key={qNum} className="bg-white rounded-lg shadow p-6 mb-4">
                    <div className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full text-sm">
                        Q{qNum}
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 mb-3">{q.q}</p>
                        
                        <div className="space-y-2 mb-4">
                          {q.options.map((opt, i) => (
                            <div 
                              key={i}
                              className={`p-3 rounded-lg border ${
                                showAnswers && i === q.answer 
                                  ? 'bg-green-50 border-green-500' 
                                  : 'bg-gray-50 border-gray-200'
                              }`}
                            >
                              <span className="font-medium">{String.fromCharCode(97 + i)})</span> {opt}
                            </div>
                          ))}
                        </div>
                        
                        {showAnswers && (
                          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                            <p className="font-semibold text-green-700 mb-2">
                              ✓ Answer: {String.fromCharCode(97 + q.answer)}) {q.options[q.answer]}
                            </p>
                            <p className="text-gray-700 text-sm italic">{q.explanation}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SAPBuildMCQ;

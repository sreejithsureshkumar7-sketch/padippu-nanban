'use strict';
module.exports = [
{
  slug: 'computer-networks', name: 'Computer Networks', icon: 'network', color: '#0891b2',
  description: 'How computers connect, address each other, and exchange data reliably across a network.',
  topics: [
    {
      slug: 'osi-and-tcp-ip-models', title: 'OSI & TCP/IP Models',
      intro: 'A network model divides communication into layers, where each layer has one clear job and uses the service of the layer below it. The OSI model has 7 layers and is used for teaching and troubleshooting, while the TCP/IP model has 4 layers and is the model actually used on the Internet.',
      tamil: 'Layer layer ஆகப் பிரித்து வேலை செய்யும் யோசனை தான் இது. ஒரு பிரச்சினை வந்தால் எந்த layer-இல் பிரச்சினை என்று எளிதாகக் கண்டுபிடிக்கலாம்.',
      keyPoints: [
        'OSI layers from bottom to top: Physical, Data Link, Network, Transport, Session, Presentation, Application. Remember: Please Do Not Throw Sausage Pizza Away.',
        'Physical layer sends raw bits as electrical, light, or radio signals over cables or Wi-Fi. Data Link layer uses MAC addresses and frames to deliver data within one local network, and it detects errors using a checksum.',
        'Network layer uses IP addresses and routers to move packets between different networks. Transport layer uses TCP or UDP and port numbers to deliver data to the correct application on a computer.',
        'Session layer manages starting, maintaining, and ending a conversation. Presentation layer handles data format, compression, and encryption. Application layer is closest to the user, for example HTTP, DNS, FTP, and SMTP.',
        'TCP/IP model combines layers: Network Access, Internet, Transport, and Application. In OSI, data going down is encapsulated with headers at each layer, and data going up is decapsulated by removing those headers.'
      ],
      example: 'Sending an email (encapsulation):\nApplication : SMTP message is created\nTransport   : TCP adds port numbers -> segment\nNetwork     : IP adds source/destination IP -> packet\nData Link   : Ethernet adds MAC addresses -> frame\nPhysical    : Frame is sent as bits on the cable\n\nReceiver reverses the same steps (decapsulation).',
      examPoints: [
        'Draw and label all 7 OSI layers with one function and one protocol or device for each layer.',
        'Compare OSI and TCP/IP models in a table: number of layers, purpose, and which OSI layers are combined in TCP/IP.',
        'Explain encapsulation and decapsulation with a diagram; this is a very frequently asked 5-mark question.'
      ],
      mcqs: [
        { q: 'Which OSI layer is responsible for routing packets between different networks?', options: ['Data Link layer', 'Network layer', 'Session layer', 'Physical layer'], answer: 1, explain: 'The Network layer uses IP addresses and routers to forward packets across networks.' },
        { q: 'How many layers are there in the TCP/IP model?', options: ['5', '7', '4', '6'], answer: 2, explain: 'TCP/IP has 4 layers: Network Access, Internet, Transport, and Application.' },
        { q: 'At the Transport layer, a unit of data with TCP header is called a:', options: ['Frame', 'Packet', 'Segment', 'Bit'], answer: 2, explain: 'TCP data units are segments, IP units are packets, and Data Link units are frames.' }
      ]
    },
    {
      slug: 'ip-addressing-and-subnetting', title: 'IP Addressing & Subnetting',
      intro: 'An IP address identifies a device on a network, and a subnet mask separates the network part from the host part of that address. Subnetting divides one large network into smaller networks to reduce waste, improve security, and control broadcast traffic.',
      tamil: 'IP address வீட்டின் முகவரி போன்றது, subnet mask எந்தத் தெரு, எந்த வீடு என்று பிரித்துக் காட்டும். Subnetting என்றால் பெரிய network-ஐச் சிறிய சிறிய network-களாகப் பிரிப்பது.',
      keyPoints: [
        'IPv4 address is 32 bits written as 4 decimal numbers from 0 to 255, for example 192.168.1.10. IPv6 is 128 bits written in hexadecimal, for example 2001:db8::1, and it solves IPv4 address shortage.',
        'Private IPv4 ranges are 10.0.0.0/8, 172.16.0.0 to 172.31.255.255 (/12), and 192.168.0.0/16. Private addresses are used inside homes and colleges and are not routed on the public Internet.',
        'CIDR notation /24 means the first 24 bits are the network part, so the mask is 255.255.255.0 and 8 bits remain for hosts. Usable hosts = 2^h - 2, where h is host bits; /24 gives 2^8 - 2 = 254 usable hosts.',
        'For 192.168.1.0/26: mask is 255.255.255.192, each subnet has 64 addresses and 62 usable hosts. Subnets start at .0, .64, .128, and .192; for .64 subnet, network is .64, usable hosts are .65 to .126, broadcast is .127.',
        'Network address has all host bits 0 and broadcast address has all host bits 1; neither can be given to a device. Default gateway is normally the router address in the same subnet, used to reach other networks.'
      ],
      example: 'Given: 192.168.10.50/26\nMask            : 255.255.255.192\nBlock size      : 256 - 192 = 64\nSubnets         : .0, .64, .128, .192\n50 falls in     : 192.168.10.0/26 subnet\nUsable hosts    : 192.168.10.1 to 192.168.10.62\nBroadcast       : 192.168.10.63\nTotal usable    : 2^6 - 2 = 62 hosts',
      examPoints: [
        'Practice subnetting sums: given an IP and CIDR, find network address, broadcast address, usable range, and number of hosts.',
        'Memorise private IP ranges and why NAT is needed to connect private networks to the Internet.',
        'Compare IPv4 and IPv6: address size, notation, total addresses, and header simplicity.'
      ],
      mcqs: [
        { q: 'How many usable host addresses are in a /24 network?', options: ['256', '254', '255', '128'], answer: 1, explain: 'Host bits = 8, so usable hosts = 2^8 - 2 = 254 after removing network and broadcast.' },
        { q: 'Which of these is a private IP address?', options: ['8.8.8.8', '192.168.1.5', '203.0.113.10', '1.1.1.1'], answer: 1, explain: '192.168.0.0/16 is a private range used inside local networks.' },
        { q: 'What is the subnet mask for /26?', options: ['255.255.255.0', '255.255.255.128', '255.255.255.192', '255.255.255.224'], answer: 2, explain: '/26 means 26 network bits; the last octet is 11000000 = 192.' }
      ]
    },
    {
      slug: 'tcp-vs-udp', title: 'TCP vs UDP',
      intro: 'TCP and UDP are the two main Transport layer protocols that deliver data to applications using port numbers. TCP is reliable and connection-oriented, while UDP is fast and connectionless, so the choice depends on whether correctness or speed matters more.',
      tamil: 'TCP பதிவு அஞ்சல் போன்றது, வந்து சேர்ந்ததை உறுதி செய்யும். UDP சாதாரண அஞ்சல் போன்றது, வேகமாகச் செல்லும் ஆனால் உத்தரவாதம் கிடையாது.',
      keyPoints: [
        'TCP first creates a connection using a three-way handshake: SYN, SYN-ACK, ACK. After data transfer, the connection is closed properly, usually with FIN and ACK messages.',
        'TCP guarantees reliable, in-order delivery using sequence numbers, acknowledgements, retransmission of lost segments, and flow control so a fast sender does not overload a slow receiver.',
        'UDP sends datagrams without a connection, acknowledgement, or retransmission. It has a small 8-byte header compared with the minimum 20-byte TCP header, so it has less overhead and lower delay.',
        'Use TCP where every byte matters: web pages (HTTP/HTTPS), email, file transfer, and databases. Use UDP where delay hurts more than small loss: live video, online games, voice calls, and DNS queries.',
        'Port numbers identify the application: HTTP 80, HTTPS 443, DNS 53, FTP 21, SSH 22, SMTP 25. Ports 0 to 1023 are well-known ports reserved for standard services.'
      ],
      example: 'TCP three-way handshake:\nClient -> Server : SYN      (I want to connect)\nServer -> Client : SYN-ACK  (Okay, I am ready)\nClient -> Server : ACK      (Confirmed, start sending)\n\nWell-known ports:\nHTTP 80 | HTTPS 443 | DNS 53 | SSH 22 | FTP 21',
      examPoints: [
        'Write a comparison table of TCP vs UDP with at least 6 points: connection, reliability, order, speed, header size, and applications.',
        'Explain the TCP three-way handshake with a neat diagram and label SYN, SYN-ACK, and ACK.',
        'Be ready to justify protocol choice: why DNS uses UDP and why file transfer uses TCP.'
      ],
      mcqs: [
        { q: 'Which protocol is best for live video streaming where low delay is most important?', options: ['TCP', 'UDP', 'FTP', 'SMTP'], answer: 1, explain: 'UDP has low overhead and no retransmission delay, which suits live streaming.' },
        { q: 'The TCP three-way handshake sequence is:', options: ['ACK, SYN, SYN-ACK', 'SYN, ACK, SYN-ACK', 'SYN, SYN-ACK, ACK', 'FIN, SYN, ACK'], answer: 2, explain: 'Client sends SYN, server replies SYN-ACK, client confirms with ACK.' },
        { q: 'Which port is used by HTTPS?', options: ['80', '53', '22', '443'], answer: 3, explain: 'HTTPS uses port 443, while plain HTTP uses port 80.' }
      ]
    },
    {
      slug: 'dns-http-and-https', title: 'DNS, HTTP & HTTPS',
      intro: 'DNS converts a domain name that humans remember, such as example.com, into an IP address that computers use. HTTP is the protocol browsers use to request and receive web pages, and HTTPS is HTTP protected by TLS encryption.',
      tamil: 'DNS தொலைபேசி தொடர்பு பட்டியல் போன்றது, பெயர் கொடுத்தால் எண்ணை (IP) தரும். HTTPS என்றால் உங்கள் data-வைப் பூட்டி அனுப்பும், நடுவில் யாரும் படிக்க முடியாது.',
      keyPoints: [
        'DNS resolution steps: browser cache, then recursive resolver, then root server, then TLD server (.com), then authoritative server which returns the final IP address. Answers are cached for a time called TTL.',
        'Important DNS records: A record maps a name to IPv4, AAAA maps to IPv6, CNAME creates an alias to another name, MX points to the mail server, and TXT stores text used for verification.',
        'HTTP is stateless, meaning each request is independent; cookies and sessions are used to remember a logged-in user. Common methods: GET reads data, POST sends new data, PUT/PATCH updates, DELETE removes.',
        'HTTP status codes: 200 OK, 201 Created, 301 Moved Permanently, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, and 500 Internal Server Error.',
        'HTTPS uses TLS to encrypt data, verify the server identity with a certificate, and protect data from tampering. It runs on port 443, while HTTP runs on port 80 and sends data in plain text.'
      ],
      example: 'What happens when you open https://example.com\n1. DNS lookup: example.com -> 93.184.215.14 (example IP)\n2. TCP connection to port 443 + TLS handshake\n3. Browser sends: GET / HTTP/1.1  Host: example.com\n4. Server replies: HTTP/1.1 200 OK + HTML page\n5. Browser renders HTML, CSS, and JavaScript',
      examPoints: [
        'Explain DNS resolution step by step with root, TLD, and authoritative servers; draw the flow.',
        'Compare HTTP and HTTPS: port, encryption, certificate, and security.',
        'Memorise common HTTP methods and status codes with one example for each group (2xx, 3xx, 4xx, 5xx).'
      ],
      mcqs: [
        { q: 'What is the main function of DNS?', options: ['Encrypt web traffic', 'Convert domain names to IP addresses', 'Assign MAC addresses', 'Route packets between networks'], answer: 1, explain: 'DNS translates human-readable domain names into IP addresses.' },
        { q: 'Which DNS record maps a domain name to an IPv4 address?', options: ['MX', 'CNAME', 'A', 'TXT'], answer: 2, explain: 'The A record holds the IPv4 address; AAAA holds IPv6.' },
        { q: 'HTTP status code 404 means:', options: ['Server error', 'Unauthorized', 'Not Found', 'Moved Permanently'], answer: 2, explain: '404 means the requested page or resource was not found on the server.' }
      ]
    },
    {
      slug: 'network-devices-and-topologies', title: 'Network Devices & Topologies',
      intro: 'Network devices such as hubs, switches, and routers connect computers and decide where data should go. Topology means the arrangement of devices and cables in a network, and it affects cost, speed, and what happens when one cable or device fails.',
      tamil: 'Switch வீட்டுக்குள் சரியான அறைக்கு அனுப்பும், router வேறு வீட்டுக்கு (வேறு network-க்கு) அனுப்பும். Topology என்றால் cable எல்லாம் எப்படி இணைத்திருக்கிறது என்று சொல்லும் வடிவம்.',
      keyPoints: [
        'Hub (Layer 1) repeats incoming data to all ports, causing collisions and wasting bandwidth; it is obsolete. Switch (Layer 2) learns MAC addresses and forwards frames only to the correct port, so modern LANs use switches.',
        'Router (Layer 3) connects different networks using IP addresses and chooses the best path. A modem converts signals for the ISP line, and a wireless access point connects Wi-Fi devices to a wired LAN.',
        'Star topology connects every device to a central switch; one cable failure affects only that device, but central switch failure stops the network. This is the most common topology in colleges and offices.',
        'Bus topology uses one main cable and a break can stop the whole network. Ring topology passes data around a circle. Mesh topology gives multiple paths for high reliability but costs more cable, so it is used in critical backbones and the Internet core.',
        'LAN covers a building, MAN covers a city, and WAN covers large areas such as the Internet. Bandwidth is capacity in bits per second, latency is delay, and throughput is the actual data rate achieved.'
      ],
      example: 'College lab network:\n        [Router] ---- Internet\n            |\n         [Switch]\n        /   |    \\\n     PC1   PC2   PC3     <- Star topology\n\nPC1 to PC2  : Switch forwards using MAC address\nPC1 to web  : Router forwards using IP address',
      examPoints: [
        'Compare hub, switch, and router with OSI layer, address used, and forwarding behaviour.',
        'Draw star, bus, ring, and mesh topologies and write two advantages and two disadvantages of each.',
        'Differentiate LAN, MAN, and WAN with area, speed, ownership, and one example each.'
      ],
      mcqs: [
        { q: 'Which device forwards frames using MAC addresses within a LAN?', options: ['Router', 'Switch', 'Modem', 'Repeater'], answer: 1, explain: 'A switch works at Layer 2 and forwards frames to the correct MAC address.' },
        { q: 'In which topology does every device connect to a central switch?', options: ['Bus', 'Ring', 'Star', 'Mesh'], answer: 2, explain: 'Star topology connects all devices to one central device.' },
        { q: 'Which topology provides multiple paths and the highest reliability?', options: ['Bus', 'Mesh', 'Star', 'Ring'], answer: 1, explain: 'Mesh has redundant links, so data can take another path if one link fails.' }
      ]
    }
  ]
},
{
  slug: 'java', name: 'Java', icon: 'coffee', color: '#ea580c',
  description: 'Object-oriented programming in Java: classes, inheritance, interfaces, exceptions, and collections.',
  topics: [
    {
      slug: 'classes-objects-and-constructors', title: 'Classes, Objects & Constructors',
      intro: 'A class is a blueprint that defines data (fields) and behaviour (methods), and an object is a real instance created from that blueprint using the new keyword. A constructor is a special method with the same name as the class that runs automatically when an object is created to initialise its values.',
      tamil: 'Class என்றால் வீட்டுத் திட்டம், object என்றால் கட்டிய வீடு. Constructor என்றால் வீடு கட்டும்போதே மின்சாரம், தண்ணீர் இணைப்பைத் தயார் செய்யும் வேலை.',
      keyPoints: [
        'Fields store object state and methods define behaviour. Each object gets its own copy of instance variables, while static variables belong to the class and are shared by all objects.',
        'A constructor has no return type, not even void, and its name must exactly match the class name. If you write no constructor, Java provides a default no-argument constructor; once you write any constructor, the default one is not provided.',
        'Constructor overloading means writing multiple constructors with different parameter lists, so objects can be created in different ways. Use this(...) to call another constructor of the same class, and it must be the first statement.',
        'The this keyword refers to the current object and is used to separate a field from a parameter with the same name, for example this.name = name. Encapsulation keeps fields private and allows access through public getter and setter methods.',
        'Access modifiers control visibility: private is class only, default is package only, protected adds subclasses, and public is everywhere. A reference variable stores the address of the object in heap memory, not the object itself.'
      ],
      example: 'class Student {\n    private String name;\n    private int marks;\n\n    Student(String name, int marks) { // constructor\n        this.name = name;\n        this.marks = marks;\n    }\n    void display() {\n        System.out.println(name + " : " + marks);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Student s1 = new Student("Anitha", 92);\n        s1.display(); // Anitha : 92\n    }\n}',
      examPoints: [
        'Define class, object, and constructor with a program; explain why a constructor has no return type.',
        'Compare default constructor and parameterised constructor, and explain constructor overloading with code.',
        'Explain encapsulation and the use of this keyword; both are common viva and theory questions.'
      ],
      mcqs: [
        { q: 'Which statement about constructors is correct?', options: ['A constructor must return void', 'A constructor has the same name as the class and no return type', 'A constructor is called using the object name after creation', 'Every class must declare a constructor'], answer: 1, explain: 'Constructors share the class name, have no return type, and run automatically at object creation.' },
        { q: 'What does the new keyword do in Java?', options: ['Declares a variable', 'Creates an object in heap memory and calls the constructor', 'Imports a package', 'Makes a variable constant'], answer: 1, explain: 'new allocates memory for the object and invokes its constructor.' },
        { q: 'A static variable in Java is:', options: ['Copied separately into every object', 'Shared by all objects of the class', 'Accessible only inside one method', 'Always private'], answer: 1, explain: 'Static members belong to the class, so all objects share one copy.' }
      ]
    },
    {
      slug: 'inheritance-and-polymorphism', title: 'Inheritance & Polymorphism',
      intro: 'Inheritance lets a subclass reuse and extend the fields and methods of a superclass using the extends keyword, which reduces repeated code. Polymorphism means one method name can behave in different ways, through method overloading at compile time and method overriding at runtime.',
      tamil: 'அப்பாவிடம் இருந்து சொத்து வருவது போல, parent class பண்புகள் child class-க்கு வரும். Polymorphism என்றால் ஒரே பெயர், ஆனால் வேலை சூழ்நிலைக்கு ஏற்றபடி மாறும்.',
      keyPoints: [
        'Java supports single, multilevel, and hierarchical inheritance with classes, but not multiple inheritance of classes, to avoid the diamond problem. Multiple inheritance is achieved through interfaces.',
        'The super keyword calls the parent constructor with super(...) as the first statement, accesses parent fields, and calls parent methods such as super.display(). Parent constructors run before child constructors.',
        'Method overriding: subclass provides its own version of a parent method with the same signature. Rules: access cannot be reduced, return type must be same or a subtype, and private, static, and final methods cannot be overridden.',
        'Method overloading: same method name with different parameter number, type, or order in the same class; return type alone cannot overload. Overloading is compile-time polymorphism, overriding with dynamic method dispatch is runtime polymorphism.',
        'Upcasting a child object to a parent reference is automatic and enables polymorphic calls; the actual object type decides which overridden method runs. Use instanceof to check type safely before downcasting.'
      ],
      example: 'class Animal {\n    void sound() { System.out.println("Animal makes a sound"); }\n}\nclass Dog extends Animal {\n    @Override\n    void sound() { System.out.println("Dog barks"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Dog(); // upcasting\n        a.sound();            // Dog barks (runtime polymorphism)\n    }\n}',
      examPoints: [
        'Explain types of inheritance with diagrams and state why Java does not support multiple inheritance through classes.',
        'Compare method overloading and method overriding in a table with rules and examples.',
        'Write a program showing runtime polymorphism using a parent reference and child objects.'
      ],
      mcqs: [
        { q: 'Which keyword is used for inheritance in Java?', options: ['implements', 'extends', 'inherits', 'super'], answer: 1, explain: 'A class inherits from another class using the extends keyword.' },
        { q: 'Method overriding is an example of:', options: ['Compile-time polymorphism', 'Runtime polymorphism', 'Encapsulation', 'Abstraction only'], answer: 1, explain: 'The overridden method to run is decided at runtime based on the actual object.' },
        { q: 'Which methods cannot be overridden?', options: ['public methods', 'protected methods', 'final methods', 'methods with parameters'], answer: 2, explain: 'A final method cannot be overridden; private and static methods also cannot be truly overridden.' }
      ]
    },
    {
      slug: 'interfaces-and-abstract-classes', title: 'Interfaces & Abstract Classes',
      intro: 'Abstraction hides implementation details and shows only what an object can do. An abstract class can contain both abstract and concrete methods, while an interface defines a contract of methods that implementing classes must provide.',
      tamil: 'Interface என்றால் ஒரு ஒப்பந்தம் போன்றது, கையெழுத்திட்டால் எல்லா வேலையும் செய்ய வேண்டும். Abstract class என்றால் பாதி தயாரான வீடு, மீதியை நீங்கள் முடிக்க வேண்டும்.',
      keyPoints: [
        'An abstract class is declared with abstract, cannot be instantiated directly, and may have constructors, instance variables, concrete methods, and abstract methods that subclasses must implement or also declare abstract.',
        'Interface methods are implicitly public and abstract (before default methods), variables are implicitly public static final constants, and a class uses implements to follow one or more interfaces.',
        'Since Java 8, interfaces can have default and static methods with bodies. Since Java 9, private methods are also allowed in interfaces to share helper code.',
        'Use an abstract class when related classes share common code and state, for example Vehicle with a common fuel field. Use an interface when unrelated classes share only a capability, for example Payable for UPI, card, and cash classes.',
        'A class can extend only one class but implement many interfaces. If a class does not implement all interface methods, it must be declared abstract.'
      ],
      example: 'interface Payable {\n    void pay(double amount); // public abstract by default\n}\nclass UpiPayment implements Payable {\n    public void pay(double amount) {\n        System.out.println("Paid Rs." + amount + " via UPI");\n    }\n}\nabstract class Shape {\n    abstract double area();\n    void show() { System.out.println("Area = " + area()); }\n}\nclass Circle extends Shape {\n    double r = 7;\n    double area() { return 3.14159 * r * r; }\n}',
      examPoints: [
        'Compare abstract class and interface in a table: instantiation, variables, constructors, multiple inheritance, and method types.',
        'Write a program using an interface with two implementing classes, a favourite lab and theory question.',
        'Explain when to choose an abstract class over an interface with a real example.'
      ],
      mcqs: [
        { q: 'Which statement is true about an abstract class?', options: ['It can be instantiated directly', 'It can have both abstract and concrete methods', 'All its methods must be abstract', 'It cannot have a constructor'], answer: 1, explain: 'Abstract classes can mix abstract methods with concrete methods and constructors.' },
        { q: 'Variables declared in an interface are implicitly:', options: ['private and static', 'public, static and final', 'protected and final', 'public and non-static'], answer: 1, explain: 'Interface variables are constants: public static final by default.' },
        { q: 'A Java class can:', options: ['Extend many classes and implement one interface', 'Extend one class and implement many interfaces', 'Extend many classes only', 'Neither extend nor implement'], answer: 1, explain: 'Single class inheritance, but multiple interface implementation is allowed.' }
      ]
    },
    {
      slug: 'exception-handling', title: 'Exception Handling',
      intro: 'An exception is an abnormal event during program execution, such as dividing by zero or opening a missing file, that would otherwise stop the program suddenly. Exception handling with try, catch, and finally lets the program recover gracefully and show a proper message instead of crashing.',
      tamil: 'Program இயங்கும்போது பிரச்சினை வந்தால் முழுவதும் crash ஆகாமல், கையாண்டு அடுத்த படிக்குச் செல்ல வைப்பது தான் exception handling.',
      keyPoints: [
        'Checked exceptions are checked at compile time and must be handled or declared, for example IOException and FileNotFoundException. Unchecked exceptions occur at runtime, for example ArithmeticException, NullPointerException, and ArrayIndexOutOfBoundsException.',
        'Code that may fail goes in try, handling code goes in catch, and finally always executes whether an exception occurs or not, so it is used to close files and connections. Try-with-resources closes resources automatically.',
        'Multiple catch blocks are allowed, but they must be ordered from specific subclass to general superclass; catching Exception first makes later catches unreachable and causes a compile error.',
        'throw manually throws an exception object, for example throw new IllegalArgumentException("Age cannot be negative"). throws in a method signature declares that the caller must handle the checked exception.',
        'All exceptions inherit from Throwable; Error covers serious JVM problems like OutOfMemoryError that programs should not catch, while Exception covers problems programs can handle. Custom exceptions extend Exception or RuntimeException.'
      ],
      example: 'public class Main {\n    public static void main(String[] args) {\n        try {\n            int a = 10, b = 0;\n            int c = a / b; // ArithmeticException\n            System.out.println(c);\n        } catch (ArithmeticException e) {\n            System.out.println("Cannot divide by zero");\n        } finally {\n            System.out.println("This always runs");\n        }\n    }\n}\n// Output: Cannot divide by zero / This always runs',
      examPoints: [
        'Compare checked and unchecked exceptions with examples and the exception class hierarchy diagram.',
        'Explain try, catch, finally, throw, and throws, especially the difference between throw and throws.',
        'Write a program with multiple catch blocks in correct order and a finally block.'
      ],
      mcqs: [
        { q: 'Which block always executes whether an exception occurs or not?', options: ['try', 'catch', 'finally', 'throws'], answer: 2, explain: 'finally runs in all cases and is used for cleanup such as closing files.' },
        { q: 'Which of these is a checked exception?', options: ['NullPointerException', 'ArithmeticException', 'IOException', 'ArrayIndexOutOfBoundsException'], answer: 2, explain: 'IOException is checked at compile time and must be handled or declared.' },
        { q: 'The throws keyword is used to:', options: ['Throw an exception manually', 'Declare that a method may throw an exception to its caller', 'Catch an exception', 'Create a custom exception class'], answer: 1, explain: 'throws in the signature passes responsibility for handling to the caller; throw actually throws.' }
      ]
    },
    {
      slug: 'collections-framework', title: 'Collections Framework',
      intro: 'The Java Collections Framework provides ready-made data structures such as List, Set, and Map to store and process groups of objects efficiently. Generics like ArrayList<String> give type safety, so wrong-type data is caught at compile time instead of causing runtime errors.',
      tamil: 'Array size-ஐ நிலையாக வைக்க வேண்டும், ஆனால் ArrayList தேவைக்கு ஏற்றபடி பெரிதாகும். List, Set, Map எல்லாமே தயாரான பெட்டி போன்றது, data-வை எளிதாக store செய்ய.',
      keyPoints: [
        'List keeps insertion order and allows duplicates: ArrayList is fast for reading by index, LinkedList is better for frequent insertions and deletions in the middle. Both implement the List interface.',
        'Set does not allow duplicates: HashSet is fastest with no order guarantee, LinkedHashSet keeps insertion order, and TreeSet keeps elements sorted. Adding a duplicate to a Set is simply ignored.',
        'Map stores key-value pairs with unique keys: HashMap is unordered and fast, LinkedHashMap keeps insertion order, TreeMap sorts by key. Common methods are put, get, containsKey, remove, and keySet.',
        'Queue follows FIFO order; ArrayDeque is the recommended general queue and stack implementation. PriorityQueue removes elements by priority rather than arrival order.',
        'Use enhanced for loop or Iterator to traverse collections; Iterator also allows safe removal during traversal. Collections.sort(list) sorts a list, and Comparator defines custom sorting, for example by marks descending.'
      ],
      example: 'import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<String> names = new ArrayList<>();\n        names.add("Anitha");\n        names.add("Bala");\n        names.add("Anitha"); // duplicates allowed in List\n        System.out.println(names); // [Anitha, Bala, Anitha]\n\n        HashMap<String, Integer> marks = new HashMap<>();\n        marks.put("Anitha", 92);\n        marks.put("Bala", 85);\n        System.out.println(marks.get("Anitha")); // 92\n    }\n}',
      examPoints: [
        'Draw the Collections hierarchy: Collection, List, Set, Queue, and Map with implementation classes.',
        'Compare ArrayList vs LinkedList, HashSet vs TreeSet, and HashMap vs TreeMap.',
        'Write programs to store student names in a List, remove duplicates using a Set, and count word frequency using a HashMap.'
      ],
      mcqs: [
        { q: 'Which collection does not allow duplicate elements?', options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'], answer: 2, explain: 'Set implementations such as HashSet store only unique elements.' },
        { q: 'In a HashMap, which part must be unique?', options: ['Value', 'Key', 'Both key and value', 'Neither'], answer: 1, explain: 'Keys are unique in a Map; values may repeat.' },
        { q: 'Which is best when you mostly read elements by index?', options: ['LinkedList', 'ArrayList', 'TreeSet', 'PriorityQueue'], answer: 1, explain: 'ArrayList gives O(1) random access by index.' }
      ]
    }
  ]
},
{
  slug: 'python', name: 'Python', icon: 'code', color: '#2563eb',
  description: 'Python programming from variables and data structures to OOP, files, and error handling.',
  topics: [
    {
      slug: 'variables-lists-and-dictionaries', title: 'Variables, Lists & Dictionaries',
      intro: 'A variable in Python is a name that refers to a value, and its type is decided automatically by the value assigned to it. Lists store ordered, changeable collections, while dictionaries store key-value pairs for fast lookup by a meaningful key.',
      tamil: 'Variable என்றால் பெயர் ஒட்டிய பெட்டி. List என்றால் வரிசையாக வைத்த பொருள், dictionary என்றால் பெயர் சொல்லிப் பொருளை எடுக்கும் பெட்டி.',
      keyPoints: [
        'Python is dynamically typed: x = 10 makes x an int, and x = "ten" later makes it a str. Use type(x) to check. Names are case-sensitive, cannot start with a digit, and should use snake_case like student_marks.',
        'Basic types: int, float, str, bool (True/False), and None. Operators include arithmetic (+, -, *, /, // floor division, % remainder, ** power), comparison (==, !=, <, >), and logical (and, or, not). Note 7 / 2 = 3.5 but 7 // 2 = 3.',
        'A list is ordered and mutable: marks = [90, 85, 92]; indexing starts at 0, negative index -1 is the last item, and slicing marks[0:2] gives the first two items. Methods: append, insert, remove, pop, sort, len.',
        'A tuple is like a list but immutable, written with parentheses, and is used for fixed data. A set stores unique unordered items and is ideal for removing duplicates.',
        'A dictionary maps keys to values: student = {"name": "Anitha", "marks": 92}. Access with student["name"], add or update with student["grade"] = "A", and use .get(key, default) to avoid KeyError when a key may be missing.'
      ],
      example: 'marks = [90, 85, 92]\nmarks.append(78)\nprint(marks)        # [90, 85, 92, 78]\nprint(marks[0])     # 90\nprint(marks[-1])    # 78\nprint(sum(marks) / len(marks))  # 86.25\n\nstudent = {"name": "Anitha", "marks": 92}\nstudent["grade"] = "A"\nprint(student["name"], student.get("city", "Chennai"))',
      examPoints: [
        'Compare list, tuple, set, and dictionary: order, mutability, duplicates, and syntax.',
        'Practice slicing and negative indexing questions; output-based questions are very common.',
        'Write a program to find the average, maximum, and minimum of marks stored in a list without using built-in max or min.'
      ],
      mcqs: [
        { q: 'What is the output of print([10, 20, 30][-1])?', options: ['10', '20', '30', 'Error'], answer: 2, explain: 'Index -1 refers to the last element of the list.' },
        { q: 'Which data structure stores key-value pairs?', options: ['List', 'Tuple', 'Dictionary', 'Set'], answer: 2, explain: 'A dictionary maps unique keys to values, like name to marks.' },
        { q: 'What is the value of 7 // 2 in Python?', options: ['3.5', '3', '4', '1'], answer: 1, explain: '// is floor division, so 7 // 2 gives 3, while 7 % 2 gives remainder 1.' }
      ]
    },
    {
      slug: 'functions-and-modules', title: 'Functions & Modules',
      intro: 'A function is a reusable block of code defined with def that takes inputs as parameters and can return an output. A module is a Python file containing functions and variables that other programs can import and reuse.',
      tamil: 'Function என்றால் ஒரு வேலையை ஒரு முறை எழுதி, தேவைப்படும்போதெல்லாம் அழைக்கலாம். Module என்றால் வேறு file-இல் இருந்து தயாரான வேலையை எடுத்துப் பயன்படுத்துவது.',
      keyPoints: [
        'Define with def name(parameters): and indent the body consistently, usually 4 spaces. return sends a value back and ends the function; a function with no return returns None. print only displays, it does not return a usable value.',
        'Arguments can be positional, keyword (name="Anitha"), or have default values (def greet(name="Student")). Default parameters must come after non-default parameters.',
        '*args collects extra positional arguments into a tuple, and **kwargs collects extra keyword arguments into a dictionary. Lambda creates a small anonymous function, for example square = lambda x: x * x.',
        'Scope: variables created inside a function are local; variables outside are global and can be read inside. Use the global keyword only when a function must modify a global variable, and prefer passing values as parameters instead.',
        'Import modules with import math, from math import sqrt, or import math as m. Useful built-in modules: math, random, datetime, os, and json. Code under if __name__ == "__main__": runs only when the file is executed directly, not when imported.'
      ],
      example: 'def calculate_total(price, quantity, discount=0):\n    total = price * quantity\n    return total - (total * discount / 100)\n\nprint(calculate_total(500, 2))          # 1000\nprint(calculate_total(500, 2, 10))      # 900.0\nprint(calculate_total(price=200, quantity=3))  # 600\n\nimport math\nprint(math.sqrt(144))  # 12.0\nprint(math.ceil(4.2))  # 5',
      examPoints: [
        'Explain positional, keyword, default, *args, and **kwargs arguments with one program.',
        'Compare local and global scope and explain why print and return are not the same.',
        'Write functions for factorial, prime check, and Fibonacci series; these are classic exam programs.'
      ],
      mcqs: [
        { q: 'What does a Python function return if it has no return statement?', options: ['0', 'Empty string', 'None', 'It causes an error'], answer: 2, explain: 'Functions without return automatically return None.' },
        { q: 'Which is a correct way to import only sqrt from the math module?', options: ['import sqrt from math', 'from math import sqrt', 'include math.sqrt', 'using math.sqrt'], answer: 1, explain: 'The syntax is from module import name.' },
        { q: 'In def add(*args), args inside the function is a:', options: ['List', 'Dictionary', 'Tuple', 'Set'], answer: 2, explain: '*args collects extra positional arguments into a tuple.' }
      ]
    },
    {
      slug: 'oop-in-python', title: 'OOP in Python',
      intro: 'Object-oriented programming organises code into classes that combine data and the methods that work on that data. Python supports encapsulation, inheritance, polymorphism, and abstraction, using self to refer to the current object.',
      tamil: 'Class திட்டம், object வீடு, self என்றால் அந்த வீட்டின் முகவரி. Parent class வேலையை child class எடுத்துப் பயன்படுத்தலாம், அது தான் inheritance.',
      keyPoints: [
        '__init__ is the constructor method that runs when an object is created; its first parameter self refers to the new object. Instance variables are written as self.name, while class variables are shared by all objects.',
        'Methods take self as the first parameter and are called as object.method(). @classmethod receives cls and works with class data, @staticmethod receives neither and acts like a normal function inside the class.',
        'Inheritance uses class Child(Parent): and super().__init__(...) calls the parent constructor. Python supports multiple inheritance, resolved by the Method Resolution Order (MRO).',
        'Polymorphism works through method overriding and duck typing: if an object has the required method, Python uses it regardless of its class. Encapsulation uses naming conventions: _name is protected by convention and __name triggers name mangling for private-like access.',
        'Magic (dunder) methods customise behaviour: __str__ controls print output, __len__ controls len(), and __add__ controls the + operator for your objects.'
      ],
      example: 'class Student:\n    college = "Madha Arts and Science College"  # class variable\n\n    def __init__(self, name, marks):\n        self.name = name      # instance variable\n        self.marks = marks\n\n    def result(self):\n        return "Pass" if self.marks >= 40 else "Fail"\n\nclass Topper(Student):\n    def result(self):\n        return "Distinction"\n\ns = Student("Bala", 85)\nprint(s.name, s.result())      # Bala Pass\nprint(Topper("Anitha", 95).result())  # Distinction',
      examPoints: [
        'Explain self, __init__, instance variables, and class variables with a program.',
        'Write a program showing inheritance with super() and method overriding for polymorphism.',
        'Compare @classmethod and @staticmethod and explain encapsulation naming conventions _ and __.'
      ],
      mcqs: [
        { q: 'What is the role of self in a Python class?', options: ['It is a keyword for the class name', 'It refers to the current object instance', 'It creates a new object', 'It imports the class'], answer: 1, explain: 'self refers to the specific object on which the method is called.' },
        { q: 'Which method is the constructor in Python?', options: ['__init__', '__str__', 'constructor()', '__new__ only'], answer: 0, explain: '__init__ initialises a newly created object.' },
        { q: 'How is inheritance written in Python?', options: ['class Child extends Parent:', 'class Child(Parent):', 'class Child inherits Parent:', 'class Child -> Parent:'], answer: 1, explain: 'The parent class name is written in parentheses after the child class name.' }
      ]
    },
    {
      slug: 'file-handling', title: 'File Handling',
      intro: 'File handling lets a Python program store data permanently in files and read it back later, instead of losing it when the program ends. The with statement is the safe way to open files because it closes the file automatically even if an error occurs.',
      tamil: 'Program முடிந்ததும் data மறைந்துவிடும், file-இல் save செய்தால் நிரந்தரமாக இருக்கும். with பயன்படுத்தினால் file தானாகவே close ஆகிவிடும்.',
      keyPoints: [
        'Open modes: r reads (file must exist), w writes and erases old content, a appends at the end, x creates a new file and fails if it exists, and adding b means binary mode for images or PDFs, for example rb and wb.',
        'Reading methods: read() returns the whole file as one string, readline() returns one line, readlines() returns a list of lines, and iterating for line in file is memory-efficient for large files.',
        'Writing methods: write(text) writes a string without adding a newline automatically, so include \\n yourself; writelines(list) writes a list of strings. Use f-strings to format data before writing.',
        'Always use with open("data.txt", "r") as f: so the file closes automatically. Without with, you must call f.close() yourself, and forgetting it can lose buffered data.',
        'CSV files store table data as comma-separated values; use the csv module with csv.reader and csv.writer instead of splitting manually, because values may contain commas. Handle FileNotFoundError when reading a file that may not exist.'
      ],
      example: '# Write to a file\nwith open("students.txt", "w") as f:\n    f.write("Anitha,92\\n")\n    f.write("Bala,85\\n")\n\n# Read it back line by line\nwith open("students.txt", "r") as f:\n    for line in f:\n        name, marks = line.strip().split(",")\n        print(name, "scored", marks)\n# Anitha scored 92\n# Bala scored 85',
      examPoints: [
        'List all file modes with meaning and explain the difference between w and a clearly.',
        'Write a program to count lines, words, and characters in a text file.',
        'Explain why the with statement is preferred over open and close, with an example.'
      ],
      mcqs: [
        { q: 'Which mode erases existing file content before writing?', options: ['a', 'r', 'w', 'rb'], answer: 2, explain: 'w truncates the file; a appends without erasing.' },
        { q: 'What is the main advantage of using with open(...)?', options: ['It reads faster', 'It closes the file automatically', 'It creates the folder', 'It encrypts the file'], answer: 1, explain: 'The with block guarantees the file is closed when the block ends.' },
        { q: 'Which method reads the entire file as a single string?', options: ['readline()', 'readlines()', 'read()', 'get()'], answer: 2, explain: 'read() returns all content; readlines() returns a list of lines.' }
      ]
    },
    {
      slug: 'error-handling-and-comprehensions', title: 'Error Handling & Comprehensions',
      intro: 'Error handling with try and except lets a program deal with problems like invalid input or a missing file without crashing. Comprehensions provide a short, readable way to build lists, sets, and dictionaries from existing data in one line.',
      tamil: 'Error வந்தால் program நிற்காமல் கையாள்வது try-except. Comprehension என்றால் loop-ஐ ஒரே வரியில் எழுதும் குறுக்குவழி.',
      keyPoints: [
        'try contains risky code, except handles a specific error, else runs when no error occurs, and finally always runs for cleanup. Catch specific exceptions like ValueError and ZeroDivisionError before the general Exception.',
        'Common exceptions: ValueError for wrong type conversion such as int("abc"), TypeError for wrong operation types, KeyError for a missing dictionary key, IndexError for an out-of-range list index, and FileNotFoundError for a missing file.',
        'raise manually triggers an exception, for example raise ValueError("Marks cannot be negative"), which is useful for validating input. Use as e in except to read the error message.',
        'List comprehension syntax: [expression for item in iterable if condition]. Example squares = [x * x for x in range(5)] gives [0, 1, 4, 9, 16], and evens = [x for x in range(10) if x % 2 == 0] gives [0, 2, 4, 6, 8].',
        'Dictionary comprehension {x: x * x for x in range(4)} gives {0: 0, 1: 1, 2: 4, 3: 9}, and set comprehension uses curly braces without a colon. Keep comprehensions simple; if logic is complex, a normal loop is more readable.'
      ],
      example: 'try:\n    marks = int(input("Enter marks: "))\n    if marks < 0:\n        raise ValueError("Marks cannot be negative")\nexcept ValueError as e:\n    print("Invalid input:", e)\nelse:\n    print("Marks accepted:", marks)\nfinally:\n    print("Done")\n\nsquares = [x * x for x in range(1, 6)]\nprint(squares)  # [1, 4, 9, 16, 25]',
      examPoints: [
        'Explain try, except, else, and finally with a program that handles invalid user input.',
        'Convert given loops into list comprehensions and predict comprehension output; both are common questions.',
        'List five built-in exceptions with the situation that causes each one.'
      ],
      mcqs: [
        { q: 'Which exception occurs for int("hello")?', options: ['TypeError', 'ValueError', 'KeyError', 'IndexError'], answer: 1, explain: 'Converting a non-numeric string to int raises ValueError.' },
        { q: 'What is [x * 2 for x in range(4)]?', options: ['[2, 4, 6, 8]', '[0, 2, 4, 6]', '[0, 1, 2, 3]', '[1, 2, 3, 4]'], answer: 1, explain: 'range(4) gives 0,1,2,3 and doubling gives 0,2,4,6.' },
        { q: 'The finally block in Python:', options: ['Runs only if an error occurs', 'Runs only if no error occurs', 'Always runs', 'Never runs after return'], answer: 2, explain: 'finally always executes, making it suitable for cleanup code.' }
      ]
    }
  ]
},
{
  slug: 'html-css', name: 'HTML & CSS', icon: 'layout', color: '#db2777',
  description: 'Building web pages with semantic HTML, forms, modern CSS layout, and responsive design.',
  topics: [
    {
      slug: 'html-structure-and-semantic-tags', title: 'HTML Structure & Semantic Tags',
      intro: 'HTML defines the structure and content of a web page using elements written with opening and closing tags. Semantic tags describe the meaning of content, such as header, nav, and article, which helps search engines, screen readers, and other developers understand the page.',
      tamil: 'HTML வீட்டின் எலும்புக்கூடு போன்றது, CSS அதை அழகாகக் காட்டும். Semantic tag என்றால் எந்தப் பகுதி என்ன என்று பெயர் வைத்துச் சொல்வது.',
      keyPoints: [
        'Every page starts with <!DOCTYPE html>, then <html lang="en">, a <head> with meta charset, viewport, and <title>, and a <body> with visible content. The viewport meta tag is essential for correct mobile display.',
        'Headings h1 to h6 show importance; use only one h1 per page for the main title. Paragraphs use <p>, links use <a href="...">, images use <img src="..." alt="..."> where alt text is required for accessibility and when the image fails to load.',
        'Semantic layout tags: <header> for top banner, <nav> for menu links, <main> for the unique main content, <section> for a themed group, <article> for self-contained content like a blog post, <aside> for side content, and <footer> for the bottom area.',
        'Lists: <ul> for unordered bullet lists, <ol> for ordered numbered lists, and <li> for each item. Tables use <table>, <tr> for rows, <th> for header cells, and <td> for data cells; tables are for data, not page layout.',
        'Block elements like div, p, and section start on a new line and take full width; inline elements like span, a, and strong sit within a line. Use div and span only when no semantic tag fits.'
      ],
      example: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>My College</title>\n</head>\n<body>\n  <header><h1>Madha Arts and Science College</h1></header>\n  <nav><a href="index.html">Home</a> <a href="about.html">About</a></nav>\n  <main>\n    <article><h2>Placement Drive</h2><p>Details here.</p></article>\n  </main>\n  <footer><p>Copyright 2026</p></footer>\n</body>\n</html>',
      examPoints: [
        'Write the complete basic structure of an HTML5 page and explain doctype, head, and viewport meta tag.',
        'Compare semantic and non-semantic tags with examples and benefits for SEO and accessibility.',
        'Differentiate block-level and inline elements with five examples each.'
      ],
      mcqs: [
        { q: 'Which tag is used for the main navigation links of a page?', options: ['<menu-main>', '<nav>', '<header-links>', '<section>'], answer: 1, explain: 'The nav element marks the main navigation section.' },
        { q: 'Why is the alt attribute important in an img tag?', options: ['It sets image size', 'It provides alternative text for accessibility and failed loads', 'It makes the image a link', 'It compresses the image'], answer: 1, explain: 'Alt text is read by screen readers and shown if the image cannot load.' },
        { q: 'How many h1 headings should a page normally have?', options: ['One', 'Two', 'Six', 'Unlimited'], answer: 0, explain: 'One h1 for the main page title keeps a clear heading structure.' }
      ]
    },
    {
      slug: 'forms-and-input-types', title: 'Forms & Input Types',
      intro: 'An HTML form collects user input such as login details, registration data, and search queries, and sends it to a server. Choosing the correct input type gives free browser validation and the right keyboard on mobile phones.',
      tamil: 'Form என்றால் விண்ணப்பப் படிவம் போன்றது, user விவரங்களை நிரப்பிச் சமர்ப்பிப்பார்கள். சரியான input type பயன்படுத்தினால் browser-ஏ சரிபார்க்கும்.',
      keyPoints: [
        'A form uses <form action="server-url" method="post">. GET sends data in the URL and suits search; POST sends data in the request body and must be used for passwords and data that changes the server.',
        'Each input needs a name attribute, because only named fields are submitted, and a connected <label for="id"> for accessibility and easier clicking. The id must be unique on the page.',
        'Useful input types: text, email, password, number, tel, date, time, checkbox for multiple choices, radio for one choice from a group sharing the same name, file for uploads, and hidden for invisible data.',
        'Built-in validation attributes: required makes a field compulsory, minlength and maxlength limit text, min and max limit numbers and dates, pattern checks a regular expression, and placeholder shows a hint that is not a label replacement.',
        'Buttons: <button type="submit"> submits the form, type="reset" clears it, and type="button" does nothing until JavaScript is added. Select creates a dropdown with option elements, and textarea creates a multi-line text box.'
      ],
      example: '<form action="/register" method="post">\n  <label for="name">Full Name</label>\n  <input type="text" id="name" name="name" required>\n\n  <label for="email">Email</label>\n  <input type="email" id="email" name="email" required>\n\n  <label for="age">Age</label>\n  <input type="number" id="age" name="age" min="16" max="100">\n\n  <label><input type="radio" name="course" value="bsc"> B.Sc CS</label>\n  <label><input type="radio" name="course" value="bca"> BCA</label>\n\n  <button type="submit">Register</button>\n</form>',
      examPoints: [
        'Compare GET and POST methods: data location, visibility, size limit, and suitable use.',
        'Create a complete registration form with label, required, email, password, radio, checkbox, and submit button.',
        'Explain why name, id, and label-for are each needed in a form.'
      ],
      mcqs: [
        { q: 'Which method should be used to submit a login password?', options: ['GET', 'POST', 'Either, no difference', 'PUT in the URL'], answer: 1, explain: 'POST keeps data out of the URL; GET would expose the password in the address bar and history.' },
        { q: 'Radio buttons in one group must share the same:', options: ['id', 'value', 'name', 'class'], answer: 2, explain: 'A shared name makes the browser allow only one selection in the group.' },
        { q: 'Which attribute makes a form field compulsory?', options: ['mandatory', 'required', 'validate', 'needed'], answer: 1, explain: 'The required attribute blocks submission until the field is filled.' }
      ]
    },
    {
      slug: 'css-box-model-and-selectors', title: 'CSS Box Model & Selectors',
      intro: 'CSS controls the presentation of a page: colours, fonts, spacing, and layout. Every element is treated as a box made of content, padding, border, and margin, and selectors decide which elements a style rule applies to.',
      tamil: 'ஒவ்வொரு element-உம் ஒரு பெட்டி தான். உள்ளே content, சுற்றி padding, border, வெளியே margin. Selector என்றால் எந்த element-க்கு style பயன்படுத்த வேண்டும் என்று சொல்வது.',
      keyPoints: [
        'Box model from inside out: content, padding (space inside the border), border, and margin (space outside the border). Background colour covers content and padding, not margin.',
        'With default box-sizing: content-box, width sets only content width, so total width = width + padding + border. With box-sizing: border-box, width includes padding and border, which makes layout predictable; most projects set * { box-sizing: border-box; }.',
        'Selector types: element selector p, class selector .card (reusable, many elements), id selector #header (unique, one element), universal *, descendant .card p, and group selector h1, h2.',
        'Specificity decides which rule wins: inline style beats id, id beats class, class beats element; later rules win when specificity is equal. Avoid !important except as a last resort because it breaks this system.',
        'Pseudo-classes style states: a:hover when the mouse is over a link, input:focus when a field is selected, and li:first-child for the first item. Colours can be named, hex (#2563eb), rgb, or hsl.'
      ],
      example: '* { box-sizing: border-box; }\n\n.card {\n  width: 300px;          /* includes padding + border */\n  padding: 16px;         /* space inside */\n  border: 2px solid #2563eb;\n  margin: 20px auto;     /* space outside, centred */\n  background: #eff6ff;\n  border-radius: 12px;\n}\n.card h2 { color: #1e3a8a; }\n.card:hover { background: #dbeafe; }',
      examPoints: [
        'Draw the CSS box model diagram and label content, padding, border, and margin with an example calculation.',
        'Compare content-box and border-box and calculate total width for given values.',
        'Explain selector types and specificity order with examples; predict which rule wins in a given snippet.'
      ],
      mcqs: [
        { q: 'In the box model, padding is the space:', options: ['Outside the border', 'Between content and border', 'Between two elements only', 'Inside the margin'], answer: 1, explain: 'Padding sits between the content and the border; margin is outside the border.' },
        { q: 'Which selector has the highest specificity?', options: ['p', '.card', '#header', '*'], answer: 2, explain: 'ID selectors beat class and element selectors.' },
        { q: 'With box-sizing: border-box and width: 200px, padding: 20px, border: 5px, the content width is:', options: ['200px', '160px', '150px', '250px'], answer: 2, explain: 'Content = 200 - 20 - 20 - 5 - 5 = 150px because width includes padding and border.' }
      ]
    },
    {
      slug: 'flexbox-and-grid', title: 'Flexbox & Grid',
      intro: 'Flexbox and Grid are modern CSS layout systems that replaced float-based layouts. Flexbox arranges items in one direction, either a row or a column, while Grid arranges items in rows and columns together for full page layouts.',
      tamil: 'Flexbox ஒரு வரிசையாக ஒழுங்குபடுத்தும், Grid table போல row, column இரண்டு பக்கமும் ஒழுங்குபடுத்தும். Navbar-க்கு flex, புகைப்பட gallery-க்கு grid சிறந்தது.',
      keyPoints: [
        'Flexbox starts with display: flex on the container. flex-direction sets row or column, justify-content aligns along the main axis, and align-items aligns along the cross axis; center on both perfectly centres an item.',
        'Common justify-content values: flex-start, center, flex-end, space-between (first and last at edges), and space-around. flex-wrap: wrap lets items move to the next line on small screens, and gap adds clean spacing between items.',
        'Flex item properties: flex: 1 makes items share space equally, flex-grow controls how much an item expands, and order changes visual order without changing HTML.',
        'Grid starts with display: grid and grid-template-columns, for example repeat(3, 1fr) creates three equal columns where 1fr is one fraction of available space. grid-template-rows defines row sizes and gap sets spacing.',
        'Use Flexbox for navbars, button rows, and centring; use Grid for page layouts, card galleries, and dashboards. A responsive grid without media queries: grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));'
      ],
      example: '/* Navbar with Flexbox */\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 20px;\n}\n\n/* Card gallery with Grid */\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}',
      examPoints: [
        'Compare Flexbox and Grid: dimensions, best use cases, and main properties.',
        'Write CSS to centre a div horizontally and vertically using Flexbox.',
        'Create a 3-column card layout with Grid that automatically adjusts using auto-fit and minmax.'
      ],
      mcqs: [
        { q: 'Flexbox is mainly designed for layout in:', options: ['Two dimensions at once', 'One dimension: row or column', 'Print pages only', 'Tables only'], answer: 1, explain: 'Flexbox handles one axis at a time; Grid handles rows and columns together.' },
        { q: 'In a flex row, justify-content: space-between does what?', options: ['Centres all items together', 'Places first and last items at the edges with space between', 'Stacks items vertically', 'Removes all spacing'], answer: 1, explain: 'space-between pushes the first and last items to the edges and spreads the rest.' },
        { q: 'In Grid, repeat(3, 1fr) creates:', options: ['Three rows of 1px', 'Three equal-width columns', 'One column repeated in 3 pages', 'Three fixed 1fr margins'], answer: 1, explain: '1fr is one fraction of free space, so three 1fr columns are equal.' }
      ]
    },
    {
      slug: 'responsive-design-and-media-queries', title: 'Responsive Design & Media Queries',
      intro: 'Responsive design makes one website work well on phones, tablets, and desktops by adapting layout to screen size. Media queries apply different CSS rules when conditions such as screen width match, and a mobile-first approach styles small screens first, then adds rules for larger screens.',
      tamil: 'Phone-இல் பார்த்தாலும், computer-இல் பார்த்தாலும் website நன்றாகத் தெரிய வேண்டும், அது தான் responsive. Screen size-க்கு ஏற்றபடி style மாறும்.',
      keyPoints: [
        'First add <meta name="viewport" content="width=device-width, initial-scale=1.0"> in the head; without it, phones zoom out and show a tiny desktop page.',
        'Use flexible units instead of fixed pixels for layout: percentages, fr in Grid, rem for font-relative sizes (1rem is usually 16px), and vw/vh for viewport-relative sizes. Set img { max-width: 100%; height: auto; } so images never overflow.',
        'A media query looks like @media (max-width: 768px) { ... } and applies its rules only when the screen is 768px or narrower. Common breakpoints are around 480px for phones, 768px for tablets, and 1024px for laptops, but content should decide breakpoints.',
        'Mobile-first design writes base styles for phones and uses min-width queries to enhance for larger screens. It usually gives faster, simpler CSS than desktop-first with many max-width overrides.',
        'Responsive patterns: multi-column grids become one column on phones, navigation becomes a hamburger menu, font sizes reduce slightly, and tap targets stay at least about 44px tall so fingers can tap them easily.'
      ],
      example: '/* Mobile first: one column */\n.cards {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 16px;\n}\nimg { max-width: 100%; height: auto; }\n\n/* Tablet and above: two columns */\n@media (min-width: 768px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}\n\n/* Desktop: three columns */\n@media (min-width: 1024px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}',
      examPoints: [
        'Explain responsive design and why the viewport meta tag is compulsory, with its exact syntax.',
        'Write media queries that change a 3-column layout to 1 column on mobile screens.',
        'Compare mobile-first and desktop-first approaches and list flexible units with uses.'
      ],
      mcqs: [
        { q: 'What does the viewport meta tag do?', options: ['Sets page title', 'Makes the page width match the device screen width', 'Loads CSS faster', 'Blocks zoom on desktop'], answer: 1, explain: 'It tells mobile browsers to use the real device width instead of a zoomed-out desktop width.' },
        { q: 'Which media query applies styles on screens 600px wide or smaller?', options: ['@media (min-width: 600px)', '@media (max-width: 600px)', '@media (width: 600px) only desktop', '@media screen-600'], answer: 1, explain: 'max-width: 600px matches viewports up to and including 600px.' },
        { q: 'Mobile-first design means:', options: ['Designing only for phones', 'Writing base styles for small screens, then adding min-width rules for larger screens', 'Using a mobile app instead of a website', 'Removing images on mobile'], answer: 1, explain: 'Base CSS targets phones; larger screens get extra rules through min-width queries.' }
      ]
    }
  ]
}
];

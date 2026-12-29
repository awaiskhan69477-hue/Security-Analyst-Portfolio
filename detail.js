const projects=[
{id:"personal-soc-lab",title:"Personal SOC Lab — Splunk",cat:"SIEM / SECURITY OPERATIONS",intro:"A personal practice environment built to understand how endpoint telemetry reaches a SIEM and how an analyst can investigate authentication activity and suspicious events.",art:"dark",github:"",sections:[["Overview",`This lab brings together a Windows 11 endpoint and an Ubuntu-based Splunk Enterprise instance in a VMware environment. It is a learning environment for log collection, searching, dashboard building and security-event investigation.`],["Environment & architecture",`The environment includes VMware virtual machines, Ubuntu running Splunk Enterprise, a Windows 11 endpoint and Splunk Universal Forwarder for forwarding endpoint telemetry.`],["Architecture",`<div class="architecture"><div class="arch-node">Windows 11<small>Security Events + Sysmon</small></div><div class="arch-arrow">→</div><div class="arch-node">Universal Forwarder<small>Log forwarding</small></div><div class="arch-arrow">→</div><div class="arch-node">Ubuntu / Splunk<small>Search · dashboards · analysis</small></div></div><p>This is a conceptual representation of the lab flow, not a captured network diagram.</p>`],["Log collection & investigation",`Configured log collection for Windows Security Events and Sysmon telemetry. Used SPL searches and dashboards to review authentication activity, including failed and successful logons. Practised identifying brute-force-like patterns in a controlled environment by examining repeated failures and subsequent successful authentication.`],["Practical areas",`<ul><li>Splunk Enterprise installation and configuration in the Ubuntu VM.</li><li>Splunk Universal Forwarder on the Windows endpoint.</li><li>Reviewing Windows Security Events and Sysmon data.</li><li>Writing SPL searches and building dashboards.</li><li>Investigating authentication activity and controlled brute-force patterns.</li></ul>`],["Evidence & documentation",`<div class="evidence-note">This page describes the lab setup and learning work. Screenshots and investigation results are not included here.</div>`],["Learning outcomes",`This lab has helped develop practical familiarity with SIEM log ingestion, Windows endpoint telemetry, SPL searches, dashboard creation and authentication-event investigation.`]],related:["splunk-practical","windows","threat"]},
{id:"linux-audit",title:"Linux Security Baseline Audit",cat:"LINUX SECURITY / HARDENING",intro:"A practical Ubuntu Linux review focused on understanding the system baseline, identifying unnecessary exposure and applying selected hardening improvements.",art:"olive",github:"https://github.com/awaiskhan69477-hue/Linux-Security-Baseline-Audit",sections:[["Overview",`Reviewed an Ubuntu virtual machine as a security baseline exercise. The work covered local accounts, permissions, running services, updates, firewall posture and selected system settings.`],["Areas reviewed",`<ul><li>Users, groups and account configuration.</li><li>File permissions and service ownership.</li><li>Running processes and enabled services.</li><li>System updates and repository configuration.</li><li>UFW firewall rules and network exposure.</li><li>Selected kernel/network settings.</li></ul>`],["Hardening work",`Applied selected changes based on the audit, including reviewing firewall rules, disabling identified unnecessary services, using a dedicated Splunk service account and checking service behaviour after changes. The project report and evidence repository provide the detailed record.`],["Verification",`Compared system configuration and service/network observations before and after selected hardening actions. A filtered port result is treated as filtered; it is not presented as proof that a service is stopped.`],["Evidence & repository",`See the GitHub repository for the project report and available evidence.`]],related:["personal-soc-lab","linux"]},
{id:"pcap-webshell",title:"Web Shell Attack — Network Traffic Analysis",cat:"NETWORK FORENSICS / PCAP",intro:"A Blue Team Labs Online investigation analysing packet-capture evidence related to scanning, malicious file upload, command execution and reverse-shell activity.",art:"pale",github:"https://github.com/awaiskhan69477-hue/BTLO-Web-Shell-Network-Traffic-Analysis-",sections:[["Overview",`Analysed network traffic in a PCAP to understand the sequence of suspicious activity and identify supporting packet evidence.`],["Tools & methods",`Used Wireshark and NetworkMiner to inspect network conversations, identify relevant traffic and examine indicators associated with the scenario.`],["Investigation focus",`The analysis covered network scanning, a malicious file upload, command execution and reverse-shell activity. Findings were documented with packet evidence, indicators, an attack timeline and MITRE ATT&CK mappings.`],["Evidence",`The GitHub repository contains the investigation documentation.`]],related:["networking","threat"]},
{id:"cyber-threat-awareness",title:"Cyber Threat Awareness",cat:"SECURITY AWARENESS / WEB",intro:"A web-based cybersecurity awareness project focused on explaining common online threats and encouraging safer digital behaviour.",art:"dark",github:"https://github.com/awaiskhan69477-hue/cyberthreatawereness",live:"https://cyberthreat-awareness.netlify.app/",sections:[["Overview",`A public-facing awareness website intended to make cybersecurity topics easier to understand for everyday users.`],["Project links",`The live website and source repository are linked below.`]],related:[]},
{id:"soc-learning-platform",title:"SOC Lab — Learning Website",cat:"CYBERSECURITY EDUCATION / COMING SOON",intro:"A website I am currently building to help beginners learn cybersecurity through fundamentals and hands-on practice.",art:"olive",github:"",sections:[["What it will cover",`<ul><li>Cybersecurity fundamentals.</li><li>Hands-on practicals.</li><li>Practicals based on company infrastructure.</li><li>Company employee departments.</li></ul>`],["Current status",`Coming soon. The website is in development and is not available to use yet.`]],related:[]},
{id:"splunk-practical",title:"14-Day Splunk Practical Lab",cat:"SIEM / PRACTICAL TRAINING",intro:"A structured set of hands-on Splunk exercises involving SPL searches, log analysis, event correlation and security investigation.",art:"pale",github:"",sections:[["Overview",`Completed practical exercises focused on searching and analysing security events in Splunk.`],["Learning areas",`Practised SPL searches, log analysis and event correlation. Also studied Splunk Enterprise Security concepts such as notable events, risk-based alerting and investigation capabilities through technical training. Direct production Splunk Enterprise Security access is not claimed.`],["Documentation",`A shareable challenge URL and selected exercise evidence are not linked on this page yet.`]],related:["personal-soc-lab","siem"]}
];
const skills=[
{id:"siem",title:"SIEM & Security Operations",cat:"SKILL AREA / 01",intro:"Working knowledge of SIEM concepts and practical Splunk exercises, with a focus on collecting, searching and interpreting security telemetry.",tools:"Splunk Enterprise · Universal Forwarder · SPL · Dashboards",sections:[["What I've practised",`Configured a personal Splunk lab, worked with forwarded Windows telemetry, wrote SPL searches and built dashboards. Practised reviewing authentication events and suspicious activity patterns.`],["Knowledge areas",`<ul><li>SIEM fundamentals and log ingestion.</li><li>SPL searches, filtering, stats and event review.</li><li>Authentication-event investigation.</li><li>Dashboard creation and basic event correlation.</li><li>IOC analysis and incident documentation fundamentals.</li></ul>`]],related:["personal-soc-lab","splunk-practical"]},
{id:"linux",title:"Linux Administration & Security",cat:"SKILL AREA / 02",intro:"Practical exposure to Ubuntu and Kali Linux, including system review, account and permission checks, service management, firewall review and baseline hardening.",tools:"Ubuntu · Kali Linux · CentOS · Bash · UFW · systemd",sections:[["What I've worked on",`Reviewed users, groups, permissions, running services, installed updates and firewall configuration in an Ubuntu virtual machine. Applied selected hardening actions and compared configuration evidence.`],["Knowledge areas",`<ul><li>Linux authentication and system logs.</li><li>User and group management.</li><li>File permissions and ownership.</li><li>Service and process review using system tools.</li><li>UFW firewall configuration and rule review.</li><li>Basic Bash command-line use.</li></ul>`]],related:["linux-audit","personal-soc-lab"]},
{id:"windows",title:"Windows Security & Endpoint",cat:"SKILL AREA / 03",intro:"Experience working with Windows 11 endpoint telemetry, Windows Security Events, Event Viewer and Sysmon in a personal SIEM lab.",tools:"Windows 10/11 · Event Viewer · Security Logs · Sysmon · PowerShell basics",sections:[["What I've practised",`Collected and reviewed Windows Security Events and Sysmon telemetry through Splunk. Investigated authentication activity, including failed and successful logons.`],["Knowledge areas",`<ul><li>Windows Event Viewer and Security Logs.</li><li>Authentication event analysis, including common logon events.</li><li>Sysmon telemetry fundamentals.</li><li>Basic PowerShell familiarity.</li></ul>`]],related:["personal-soc-lab"]},
{id:"networking",title:"Networking & Traffic Analysis",cat:"SKILL AREA / 04",intro:"Foundational networking knowledge combined with practical packet-capture analysis and investigation using Wireshark and NetworkMiner.",tools:"TCP/IP · DNS · DHCP · HTTP/HTTPS · SSH · Wireshark · NetworkMiner",sections:[["What I've practised",`Analysed PCAP evidence in a web-shell investigation, reviewing traffic related to scanning, file upload, command execution and reverse-shell activity.`],["Knowledge areas",`<ul><li>TCP/IP and OSI model fundamentals.</li><li>DNS, DHCP and common application protocols.</li><li>HTTP/HTTPS, SSH, FTP, RDP, ARP and ICMP concepts.</li><li>Packet inspection and network conversation analysis.</li><li>Documenting indicators and investigation timelines.</li></ul>`]],related:["pcap-webshell"]},
{id:"vulnerability",title:"Vulnerability Assessment",cat:"SKILL AREA / 05",intro:"Practical exposure to authorised reconnaissance and security assessment tasks, including interpreting tool output and documenting observations.",tools:"Nmap · Nikto · Gobuster · Amass · Nuclei",sections:[["What I've worked on",`Performed authorised security assessment tasks during internship work, using reconnaissance and scanning tools and preparing reports on observations and potential issues.`],["Knowledge areas",`<ul><li>Network and service discovery.</li><li>Web-server and content discovery checks.</li><li>Reconnaissance workflow fundamentals.</li><li>Reviewing findings and writing assessment reports.</li></ul>`]],related:["linux-audit"]},
{id:"threat",title:"Threat Detection & Investigation",cat:"SKILL AREA / 06",intro:"Developing the ability to recognise suspicious patterns, review indicators and connect technical evidence to an investigation narrative.",tools:"MITRE ATT&CK · IOC analysis · authentication logs · PCAP",sections:[["What I've practised",`Reviewed authentication activity in Splunk and analysed PCAP evidence in a web-shell investigation. Documented indicators, timelines and MITRE ATT&CK mappings for the network investigation.`],["Knowledge areas",`<ul><li>Brute-force behaviour and authentication patterns.</li><li>IOC review fundamentals.</li><li>Phishing and malware analysis exercises.</li><li>MITRE ATT&CK mapping fundamentals.</li><li>Incident documentation and evidence handling.</li></ul>`]],related:["personal-soc-lab","pcap-webshell"]},
{id:"tools",title:"Security Tools & Platforms",cat:"SKILL AREA / 07",intro:"A working toolkit developed through authorised assessments, blue-team labs, network analysis and virtual lab practice.",tools:"Nmap · Nikto · Gobuster · Amass · Nuclei · Wireshark · NetworkMiner",sections:[["Practical use",`Used network and web assessment tools in authorised internship tasks and used Wireshark and NetworkMiner for packet-capture investigation. VMware Workstation and VirtualBox support isolated lab environments.`],["Learning platforms",`TryHackMe, Blue Team Labs Online and Haxcamp have supported practical learning in networking, Windows, Linux, SIEM and defensive investigation.`]],related:["pcap-webshell","linux-audit","personal-soc-lab"]},
{id:"virtualisation",title:"Virtualisation & Lab Environments",cat:"SKILL AREA / 08",intro:"Using virtualisation to create isolated environments for operating-system practice, SIEM configuration and security testing.",tools:"VMware Workstation · Oracle VirtualBox · Ubuntu · Windows 11 · Kali Linux",sections:[["What I've built",`Created a VMware-based practice environment with Ubuntu running Splunk Enterprise and a Windows 11 endpoint. Used virtual machines for Linux security baseline review and other cybersecurity exercises.`]],related:["personal-soc-lab","linux-audit"]}
];
function projectArt(p){return `<div class="detail-hero-art ${p.art}"><span class="detail-eyebrow">${p.cat}</span><div class="art-grid"></div><div class="art-orbit"></div><div class="art-title">${p.id==="personal-soc-lab"?"Signals & logs":p.id==="linux-audit"?"System baseline":p.id==="pcap-webshell"?"Packet evidence":p.id==="cyber-threat-awareness"?"Stay aware":p.id==="soc-learning-platform"?"Learn by doing":"Search & correlate"}</div></div>`}
const params=new URLSearchParams(location.search),type=params.get("type")||"project",id=params.get("id")||"personal-soc-lab";let data=type==="skill"?skills.find(x=>x.id===id):projects.find(x=>x.id===id);const root=document.querySelector("#detailContent");
function relatedLinks(ids){const list=type==="skill"?projects:skills;return ids.map(id=>{const item=list.find(x=>x.id===id);if(!item)return"";const href=type==="skill"?`detail.html?type=project&id=${id}`:`detail.html?type=skill&id=${id}`;return `<a class="related-link" href="${href}">${item.title}<span>↗</span></a>`}).join("")}
if(id==="all-projects"){root.innerHTML=`<div class="detail-eyebrow">PROJECT DIRECTORY</div><h1 class="detail-title">All featured <em>projects.</em></h1><p class="detail-lead">Explore the projects and practical learning work currently included in this portfolio.</p><div class="related-grid">${projects.map(p=>`<a class="related-link" href="detail.html?type=project&id=${p.id}">${p.title}<span>↗</span></a>`).join("")}</div>`}
else if(data){root.innerHTML=`<div class="detail-eyebrow">${data.cat||"PROJECT DETAILS"}</div><h1 class="detail-title">${data.title.replace(" — "," —<br>")}</h1><p class="detail-lead">${data.intro}</p>${type==="project"?projectArt(data):""}${type==="skill"?`<div class="detail-callout"><strong>TOOLS & CONCEPTS</strong><p>${data.tools}</p></div>`:""}${data.sections.map((s,i)=>`<section class="detail-columns"><h2>${String(i+1).padStart(2,"0")} / ${s[0]}</h2><div class="detail-body">${s[1].startsWith("<")?s[1]:`<p>${s[1]}</p>`}</div></section>`).join("")}${data.related?.length?`<section class="detail-columns"><h2>RELATED ${type==="skill"?"PROJECTS":"SKILLS"}</h2><div class="related-grid">${relatedLinks(data.related)}</div></section>`:""}<div class="detail-actions">${data.github?`<a href="${data.github}" target="_blank" rel="noopener">Open GitHub repository ↗</a>`:""}${data.live?`<a class="secondary" href="${data.live}" target="_blank" rel="noopener">Visit live website ↗</a>`:""}<a class="secondary" href="index.html#${type==="skill"?"focus":"work"}">Back to ${type==="skill"?"focus areas":"featured projects"}</a></div><div class="detail-footer detail-eyebrow">AWAIS KHAN / ${type.toUpperCase()} NOTES</div>`}
else{root.innerHTML=`<div class="detail-eyebrow">NOT FOUND</div><h1 class="detail-title">This page isn't <em>available.</em></h1><a class="button button-dark" href="index.html">Return to portfolio ↗</a>`}
document.querySelector("#year").textContent=new Date().getFullYear();

/* ---------- Detail page motion, smooth scroll and progress ---------- */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  if (window.Lenis) {
    lenis = new Lenis({
      duration: 0.65,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.3
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  const header = document.querySelector("#siteHeader");
  const progressBar = document.querySelector("#progressBar");
  let ticking = false;

  function update() {
    const top = window.scrollY || document.documentElement.scrollTop;
    const viewport = window.innerHeight;
    if (header) header.classList.toggle("is-scrolled", top > 24);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - viewport;
      progressBar.style.width = `${(max > 0 ? Math.min(1, Math.max(0, top / max)) * 100 : 0).toFixed(2)}%`;
    }
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  update();

  const content = document.querySelector("#detailContent");
  if (content) {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );
    [...content.children].forEach((child, index) => {
      child.classList.add("reveal");
      child.style.setProperty("--delay", `${Math.min(index * 45, 270)}ms`);
      observer.observe(child);
    });
  }
})();
/* ---------- Fade out before opening another page ---------- */
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || link.target === "_blank") return;
  if (!/(index|detail)\.html/.test(link.getAttribute("href"))) return;
  if (link.hash && link.pathname === location.pathname) return;
  event.preventDefault();
  document.body.classList.add("leaving");
  setTimeout(() => { location.href = link.href; }, 300);
});
window.addEventListener("pageshow", () => document.body.classList.remove("leaving"));

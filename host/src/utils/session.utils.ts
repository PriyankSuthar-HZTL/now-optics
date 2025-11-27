
export function setSessionDetails(sessionData: any){
  if (sessionData) {
    localStorage.setItem("session", JSON.stringify(sessionData));
  } 
}

export function getSessionDetails() {
  const session = localStorage.getItem("session");
  if (session) {
    return session;
  }
  return null;
}



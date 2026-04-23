function sendMessage() {
  let input = document.getElementById("userInput").value.toLowerCase();
  let chatbox = document.getElementById("chatbox");

  let response = "";

  if (input.includes("process")) {
    response = "Election process includes:\n1. Announcement\n2. Nomination\n3. Campaigning\n4. Voting\n5. Counting & Results";
  } 
  else if (input.includes("timeline")) {
    response = "Election timeline:\n- Election announced\n- Campaign period\n- Voting day\n- Counting day\n- Results declared";
  } 
  else if (input.includes("vote")) {
    response = "Steps to vote:\n1. Check voter list\n2. Visit polling booth\n3. Verify identity\n4. Use EVM\n5. Cast your vote";
  }
  else if (input.includes("evm")) {
    response = "EVM (Electronic Voting Machine) is used in India for secure and fast voting.";
  }
  else if (input.includes("eligibility")) {
    response = "To vote in India:\n- Must be 18+\n- Must be an Indian citizen\n- Must have voter ID";
  }
  else {
    response = "Try asking: process, timeline, vote, EVM, eligibility";
  }

  chatbox.innerHTML += "<p><b>You:</b> " + input + "</p>";
  chatbox.innerHTML += "<p><b>Bot:</b> " + response.replace(/\n/g, "<br>") + "</p>";
}
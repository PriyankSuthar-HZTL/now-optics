export const BUNDLE_DESCRIPTION_SPECIAL_WORDS = [
  "$BOLDS$",
  "$BOLDE$",
  "$SMDS$",
  "$SMDE$",
  "$BULLETS$",
  "$BULLETE$",
  "$LISTS$",
  "$LISTE$",
];

export const BULLET_DESCRIPTION_SPECIAL_WORDS = ["$BULLETS$", "$BULLETE$"];
export const BOLD_DESCRIPTION_SPECIAL_WORDS = ["$BOLDS$", "$BOLDE$"];
export const TAG_KEY_SEE_MORE_DETAILS = "$SMDS$";

export const BUNDLE_DESCRIPTION_TAG_MAPPING: { [key: string]: string } = {
  ["$BOLDS$"]: "<div><span class='bold'>",
  ["$BOLDE$"]: "</span></div>",
  ["$SMDS$"]: "<br /> <div id='toggleDiv'><strong>See Less Details </strong>",
  ["$SMDE$"]: "</div>",
  ["$LISTS$"]: "<ul>",
  ["$LISTE$"]: "</ul>",
  ["$BULLETS$"]: "<li>",
  ["$BULLETE$"]: "</li>",
};

//INFO: IR-49 handle subgroup display text here
//the key (bundleSubGroupName) can't change from DB so we maintain this hash.
export const BUNDLE_SUBGROUP_TEXT_MAPPING = {
  ["Standard Progressive"]: "Standard Progressive w/Anti-Glare",
  ["Premium Progressive"]: "Premium Progressives w/Anti-Glare",
  ["Ultra Premium Progressive"]: "Ultra Premium Progressive w/Anti-Glare",
};

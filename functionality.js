async function pasteElement(type = "div") {
  const selectedElement = await webflow.getSelectedElement();
  if (!selectedElement) {
    webflow.notify({  type: 'Error', message: 'Select an element on the canvas.' });
    return;
  }
  const presets = {
    div: webflow.elementPresets.DivBlock,
    rich: webflow.elementPresets.RichText,
    form: webflow.elementPresets.FormForm,
    dom: webflow.elementPresets.DOM,
    cms: webflow.elementPresets.DynamoWrapper,
    textLink: webflow.elementPresets.TextLink,
    LinkBlock: webflow.elementPresets.LinkBlock,
    List: webflow.elementPresets.List,
    Section: webflow.elementPresets.Section,
    Heading: webflow.elementPresets.Heading,
    Paragraph: webflow.elementPresets.Paragraph,
    TextBlock: webflow.elementPresets.TextBlock,
    Image: webflow.elementPresets.Image,
    Video: webflow.elementPresets.Video,
    BackgroundVideoWrapper: webflow.elementPresets.BackgroundVideoWrapper,
  };
  const preset = presets[type];

  const rootElement = await webflow.getRootElement();
  if (selectedElement.id.element === rootElement.id.element) {
    rootElement.append(preset)
    return;
  }

  if (preset) await selectedElement.after(preset);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("button[data-type]").forEach((button) => {
    const attributeValue = button.getAttribute('data-type');
    button.addEventListener("click", () => pasteElement(attributeValue));
  });
});

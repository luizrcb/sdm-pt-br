Hooks.on("init", () => {
  if (typeof game.babele !== "undefined") {
    game.babele.register({
      module: "sdm-pt-br",
      lang: "pt-BR",
      dir: "compendium",
    });

    // TODO: workaround while babele is not updated
    game.babele.registerConverters({
      customTableResults: (results, translations) => {
        return results.map((data) => {
          if (translations) {
            const translation =
              translations[data._id] ||
              translations[`${data.range[0]}-${data.range[1]}`];
            if (translation) {
              if (typeof translation === "string") {
                data = foundry.utils.mergeObject(
                  data,
                  foundry.utils.mergeObject(
                    { description: translation },
                    { translated: true },
                  ),
                );
              } else {
                const range = translation.range ?? data.range;
                data = foundry.utils.mergeObject(data, {
                  name: translation.name ?? data.name,
                  img: translation.img ?? data.img,
                  weight: translation.weight ?? data.weight,
                  range: { 0: range[0], 1: range[1] },
                  description: translation.description ?? data.description,
                  translated: true,
                });
              }
            }
          }
          if (data.documentUuid) {
            const text = game.babele.translateField(
              "name",
              foundry.utils.parseUuid(data.documentUuid).collection.collection,
              { name: data.name },
            );
            if (text) {
              return foundry.utils.mergeObject(
                data,
                foundry.utils.mergeObject({ name: text }, { translated: true }),
              );
            } else {
              return data;
            }
          }
          return data;
        });
      },
    });

    game.babele.registerConverters({
      effectCollection: function (collection, translations) {
        for (const name in translations) {
          const effect = collection.find(
            (element) => element.name === name || element._id === name,
          );
          if (!effect) continue;
          for (const property in translations[name]) {
            effect[property] = translations[name][property];
          }
        }

        return collection;
      },
      // Items embedded in an actor (a creature's attacks and traits): { "Item name": { name, description, triggers, effects } }
      itemCollection: function (collection, translations) {
        if (!Array.isArray(collection) || !translations) return collection;
        return collection.map((item) => {
          const translation = translations[item.name];
          if (!translation) return item;
          const copy = foundry.utils.deepClone(item);
          if (translation.name) copy.name = translation.name;
          if (translation.description && copy.system) copy.system.description = translation.description;
          if (translation.triggers && Array.isArray(copy.system?.triggers)) {
            copy.system.triggers = copy.system.triggers.map((trigger) =>
              translation.triggers[trigger.text] !== undefined ? { ...trigger, text: translation.triggers[trigger.text] } : trigger,
            );
          }
          if (translation.effects && Array.isArray(copy.effects)) {
            for (const effect of copy.effects) {
              const effectTranslation = translation.effects[effect.name] ?? translation.effects[effect._id];
              if (effectTranslation) Object.assign(effect, effectTranslation);
            }
          }
          return copy;
        });
      },
      // WTF counters (system.counters): { key: "translated label" }
      counterLabels: (counters, translation) => {
        if (!counters || !translation) return counters;
        const result = foundry.utils.deepClone(counters);
        for (const [key, label] of Object.entries(translation)) {
          if (result[key]) result[key].label = label;
        }
        return result;
      },
      // WTF roll triggers (system.triggers): { "original text": "translated text" }
      triggerTexts: (triggers, translation) => {
        if (!Array.isArray(triggers) || !translation) return triggers;
        return triggers.map((trigger) =>
          translation[trigger.text] !== undefined
            ? { ...trigger, text: translation[trigger.text] }
            : trigger,
        );
      },
      activeEffectChanges: (originalChanges, translationChanges) => {
        return originalChanges.map((change) => {
          if (
            translationChanges &&
            translationChanges[change.key] !== undefined
          ) {
            return {
              ...change,
              value: translationChanges[change.key],
            };
          }
          return change;
        });
      },
    });
  }
});

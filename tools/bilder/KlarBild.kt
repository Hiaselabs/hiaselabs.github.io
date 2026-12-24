package io.github.hiaselabs.tastatur

import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import org.robolectric.util.ReflectionHelpers

/** Bilder der Tastatur für die Showcase-Seite (wird vom Workflow „App-Bilder“ ins App-Repo kopiert). */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w384dp-h832dp-450dpi")
class KlarBild {
    @Test fun leer() = KeyboardHarness().screenshot("leer")

    @Test fun bairisch() {
        val h = KeyboardHarness()
        h.type("griaß di i hob ")
        h.screenshot("bairisch")
        println("TEXT bairisch: " + h.edit.text)
    }

    @Test fun vorschlaege() {
        val h = KeyboardHarness()
        h.type("vielen ")
        h.screenshot("vorschlaege")
        println("TEXT vorschlaege: " + h.edit.text)
    }

    @Test fun emojiVorschlag() {
        val h = KeyboardHarness { it.emojiSuggestions = true }
        h.type("alles gute zum geburtstag ")
        h.screenshot("emoji_vorschlag")
        println("TEXT emoji: " + h.edit.text)
    }

    @Test fun emojis() {
        val h = KeyboardHarness()
        val panels = ReflectionHelpers.getField<Any>(h.service, "panel").javaClass.enumConstants!!
        ReflectionHelpers.callInstanceMethod<Any>(
            h.service, "showPanel", ReflectionHelpers.ClassParameter.from(panels[1].javaClass, panels[1]),
        )
        h.settle()
        h.screenshot("emojis")
    }
}

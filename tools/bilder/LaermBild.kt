package de.laermwaechter

import android.content.ComponentName
import android.graphics.Bitmap
import android.graphics.Canvas
import android.os.Looper
import android.view.View
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import de.laermwaechter.core.Settings
import de.laermwaechter.ui.AppTheme
import de.laermwaechter.ui.MainScreen
import de.laermwaechter.ui.SystemStatus
import de.laermwaechter.ui.UpdateActions
import de.laermwaechter.ui.UpdateStatus
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File
import java.util.concurrent.TimeUnit

/** Bilder der echten Oberfläche mit Beispielwerten (wird vom Workflow „App-Bilder“ ins App-Repo kopiert). */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
class LaermBild {
    private fun shot(name: String, s: MonitorSnapshot) {
        val app = RuntimeEnvironment.getApplication()
        shadowOf(app.packageManager).addActivityIfNotPresent(ComponentName(app, ComponentActivity::class.java))
        val a = Robolectric.buildActivity(ComponentActivity::class.java).setup().get()
        a.setContent {
            AppTheme {
                MainScreen(s, Settings(), SystemStatus(), {}, {}, {}, {}, {},
                    UpdateStatus(version = "1.0"), UpdateActions({}, {}, {}, {}))
            }
        }
        val v = a.window.decorView
        val w = 1080; val h = 2338
        repeat(5) {
            shadowOf(Looper.getMainLooper()).idleFor(200, TimeUnit.MILLISECONDS)
            v.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY))
            v.layout(0, 0, w, h)
        }
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        v.draw(Canvas(bmp))
        File("build/screenshots").mkdirs()
        File("build/screenshots/laerm_$name.png").outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    private val laut = MonitorSnapshot(true, 94.0, false, 91.0, 64.0)
    private val ruhig = MonitorSnapshot(true, 58.0, false, 56.0, 12.0)

    @Test @Config(sdk = [34], qualifiers = "de-w393dp-h851dp-440dpi") fun lautHell() = shot("laut_hell", laut)
    @Test @Config(sdk = [34], qualifiers = "de-w393dp-h851dp-night-440dpi") fun lautDunkel() = shot("laut_dunkel", laut)
    @Test @Config(sdk = [34], qualifiers = "de-w393dp-h851dp-night-440dpi") fun ruhigDunkel() = shot("ruhig_dunkel", ruhig)
}

package com.example.hijri.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.icu.util.Calendar
import android.icu.util.IslamicCalendar
import android.icu.util.ULocale
import android.widget.RemoteViews
import com.example.hijri.R
import java.util.Date
import java.util.Locale

class HijriWidgetProvider : AppWidgetProvider() {
    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (id in appWidgetIds) {
            updateWidget(context, appWidgetManager, id)
        }
    }

    companion object {
        fun updateWidget(
            context: Context,
            manager: AppWidgetManager,
            widgetId: Int
        ) {
            val cal = IslamicCalendar(ULocale("en@calendar=islamic-umalqura"))
            cal.time = Date()

            val day = cal.get(Calendar.DAY_OF_MONTH).toString()
            val monthName = cal.getDisplayName(
                Calendar.MONTH,
                Calendar.LONG,
                Locale.ENGLISH
            ) ?: ""

            val views = RemoteViews(context.packageName, R.layout.hijri_widget)
            views.setTextViewText(R.id.day_text, day)
            views.setTextViewText(R.id.month_text, monthName)

            val launchIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
            if (launchIntent != null) {
                val pi = PendingIntent.getActivity(
                    context,
                    0,
                    launchIntent,
                    PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
                )
                views.setOnClickPendingIntent(R.id.widget_root, pi)
            }

            manager.updateAppWidget(widgetId, views)
        }
    }
}

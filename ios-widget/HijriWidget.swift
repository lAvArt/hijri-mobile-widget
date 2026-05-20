import WidgetKit
import SwiftUI

struct HijriEntry: TimelineEntry {
    let date: Date
    let day: Int
    let monthName: String
    let year: Int
}

struct HijriProvider: TimelineProvider {
    func placeholder(in context: Context) -> HijriEntry { entry(for: Date()) }

    func getSnapshot(in context: Context, completion: @escaping (HijriEntry) -> Void) {
        completion(entry(for: Date()))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<HijriEntry>) -> Void) {
        let now = Date()
        let nextMidnight = Calendar.current.nextDate(
            after: now,
            matching: DateComponents(hour: 0, minute: 0),
            matchingPolicy: .nextTime
        ) ?? now.addingTimeInterval(86_400)
        let timeline = Timeline(entries: [entry(for: now)], policy: .after(nextMidnight))
        completion(timeline)
    }

    private func entry(for date: Date) -> HijriEntry {
        var cal = Calendar(identifier: .islamicUmmAlQura)
        cal.locale = Locale(identifier: "en")
        let comps = cal.dateComponents([.day, .month, .year], from: date)

        let fmt = DateFormatter()
        fmt.calendar = cal
        fmt.locale = Locale(identifier: "en")
        fmt.dateFormat = "MMMM"

        return HijriEntry(
            date: date,
            day: comps.day ?? 0,
            monthName: fmt.string(from: date),
            year: comps.year ?? 0
        )
    }
}

struct HijriWidgetView: View {
    let entry: HijriEntry

    var body: some View {
        ZStack {
            Circle().fill(Color.black)
            VStack(spacing: 2) {
                Text("\(entry.day)")
                    .font(.system(size: 40, weight: .bold))
                    .foregroundColor(.white)
                Text(entry.monthName)
                    .font(.system(size: 10))
                    .foregroundColor(.white.opacity(0.7))
                    .lineLimit(1)
            }
        }
        .padding(6)
        .containerBackground(for: .widget) { Color.clear }
    }
}

struct HijriWidget: Widget {
    let kind: String = "HijriWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: HijriProvider()) { entry in
            HijriWidgetView(entry: entry)
        }
        .configurationDisplayName("Hijri")
        .description("Today's Hijri date.")
        .supportedFamilies([.systemSmall])
    }
}

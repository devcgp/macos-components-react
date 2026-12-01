import AppKit
import Foundation

final class SidebarSample: NSObject, NSTableViewDataSource, NSTableViewDelegate {
    private let labels = ["Favorites", "All Notes", "Recently Deleted"]

    func numberOfRows(in tableView: NSTableView) -> Int {
        labels.count
    }

    func tableView(_ tableView: NSTableView, isGroupRow row: Int) -> Bool {
        row == 0
    }

    func tableView(_ tableView: NSTableView, viewFor tableColumn: NSTableColumn?, row: Int) -> NSView? {
        NSTextField(labelWithString: labels[row])
    }
}

struct SidebarReport: Encodable {
    let operatingSystem: String
    let appearance: String
    let tableStyle: String
    let rows: [CGRect]
    let selectedRow: Int
}

let arguments = Array(CommandLine.arguments.dropFirst())
guard arguments.isEmpty || arguments == ["light"] || arguments == ["dark"] else {
    FileHandle.standardError.write(Data("Usage: xcrun swift measure-sidebar.swift [light|dark]\n".utf8))
    exit(EXIT_FAILURE)
}
let appearanceName: NSAppearance.Name = arguments == ["dark"] ? .darkAqua : .aqua
guard let appearance = NSAppearance(named: appearanceName) else {
    FileHandle.standardError.write(Data("Could not load the requested AppKit appearance.\n".utf8))
    exit(EXIT_FAILURE)
}

let sample = SidebarSample()
var rows: [CGRect] = []
var selectedRow = -1
appearance.performAsCurrentDrawingAppearance {
    let table = NSTableView(frame: NSRect(x: 0, y: 0, width: 220, height: 180))
    table.appearance = appearance
    table.style = .sourceList
    table.headerView = nil
    table.addTableColumn(NSTableColumn(identifier: NSUserInterfaceItemIdentifier("navigation")))
    table.dataSource = sample
    table.delegate = sample
    let scroll = NSScrollView(frame: table.frame)
    scroll.documentView = table
    table.reloadData()
    table.selectRowIndexes(IndexSet(integer: 1), byExtendingSelection: false)
    scroll.layoutSubtreeIfNeeded()
    rows = (0..<table.numberOfRows).map { table.rect(ofRow: $0) }
    selectedRow = table.selectedRow
}

let report = SidebarReport(
    operatingSystem: ProcessInfo.processInfo.operatingSystemVersionString,
    appearance: appearanceName == .darkAqua ? "darkAqua" : "aqua",
    tableStyle: "sourceList",
    rows: rows,
    selectedRow: selectedRow
)
let encoder = JSONEncoder()
encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
let data = try encoder.encode(report)
FileHandle.standardOutput.write(data)
FileHandle.standardOutput.write(Data([0x0A]))

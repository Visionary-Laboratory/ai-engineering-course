import PDFKit
import AppKit

// Run from site/ with the first PDF and PDF exports of the two decks, in order.
struct Region: Decodable { let start: Int; let crop: [CGFloat] }
let root = URL(fileURLWithPath:#filePath).deletingLastPathComponent().deletingLastPathComponent()
let lists = try JSONDecoder().decode([[Region]].self, from: Data(contentsOf:root.appendingPathComponent("content/agent-development/illustrations.json")))
precondition(CommandLine.arguments.count == 4)
for (idx,path) in CommandLine.arguments.dropFirst().enumerated() {
 let pdf=PDFDocument(url:URL(fileURLWithPath:path))!
 precondition(pdf.pageCount == [58,37,57][idx])
 let dir=root.appendingPathComponent("public/agent-development/images/\(idx+1)")
 try FileManager.default.createDirectory(at:dir,withIntermediateDirectories:true)
 for entry in lists[idx] {
  try autoreleasepool {
   let page=pdf.page(at:entry.start-1)!
   let c=entry.crop
   let b=page.bounds(for:.mediaBox)
   // Coordinates are relative to a 200 x 112.5 preview with origin at top left.
   let scale=12.0
   let w=Int((c[2]-c[0])*scale),h=Int((c[3]-c[1])*scale)
   let bitmap=NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:w,pixelsHigh:h,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
   let ctx=NSGraphicsContext(bitmapImageRep:bitmap)!.cgContext
   ctx.setFillColor(NSColor.white.cgColor)
   ctx.fill(CGRect(x:0,y:0,width:w,height:h))
   ctx.translateBy(x:-c[0]*scale,y:(c[3]-112.5)*scale)
   ctx.scaleBy(x:scale*200/b.width,y:scale*112.5/b.height)
   page.draw(with:.mediaBox,to:ctx)
   try bitmap.representation(using:.jpeg,properties:[.compressionFactor:0.91])!.write(to:dir.appendingPathComponent("\(entry.start).jpg"))
  }
 }
}

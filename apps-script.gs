// Google Sheet backend: Extensions > Apps Script > paste > Deploy > Web app (Anyone) > copy URL into the tracker.
function doPost(e){
  var d=JSON.parse(e.postData.contents),ss=SpreadsheetApp.getActive();
  var sh=ss.getSheetByName(d.project)||ss.insertSheet(d.project);
  var head=['id','date','fia','district','block','entrepreneurs','stage','status'].concat(d.metrics,['note']);
  if(sh.getLastRow()===0)sh.appendRow(head);
  var ids=sh.getRange(2,1,Math.max(sh.getLastRow()-1,1),1).getValues().map(function(r){return r[0]});
  d.rows.forEach(function(r){
    var row=[r.id,r.date,r.fia,r.district,r.block,r.count,r.stageName,r.status].concat(r.m,[r.note]);
    var i=ids.indexOf(r.id);
    if(i>=0)sh.getRange(i+2,1,1,row.length).setValues([row]);else sh.appendRow(row);
  });
  return ContentService.createTextOutput('ok');
}

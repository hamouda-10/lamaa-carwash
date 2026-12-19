//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const IC={
 car:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 8l2 5v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z"/><circle cx="7.5" cy="13.6" r="1.1"/><circle cx="16.5" cy="13.6" r="1.1"/></svg>',
 pin:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
 locate:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/></svg>',
 sponge:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0v2.5A4.5 4.5 0 0 1 15.5 20h-7A4.5 4.5 0 0 1 4 15.5V13z"/><circle cx="9.5" cy="12" r=".9"/><circle cx="14.5" cy="12" r=".9"/></svg>',
 cal:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.2" y="5" width="17.6" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3.2 10.5h17.6"/></svg>',
 user:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8.2" r="3.8"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>',
 list:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4" cy="6.5" r="1.1"/><circle cx="4" cy="12" r="1.1"/><circle cx="4" cy="17.5" r="1.1"/></svg>',
 card:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19"/></svg>',
 check:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6.5L9.2 17.3 4 12.1"/></svg>',
 wa:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.3L2 22l4.98-1.66a9.8 9.8 0 0 0 5.06 1.4h.01c5.44 0 9.84-4.4 9.84-9.84S17.48 2 12.04 2zm5.75 13.9c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.03.24-3.47-.72-2.94-1.16-4.78-4.2-4.92-4.4-.14-.2-1.17-1.56-1.17-2.98s.74-2.12 1-2.4c.26-.29.57-.36.76-.36l.55.01c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49l-.43.5c-.14.14-.29.3-.13.58.16.29.71 1.17 1.52 1.9 1.05.94 1.93 1.23 2.2 1.37.27.14.43.12.59-.07.16-.2.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.26.13.43.2.5.31.06.11.06.65-.18 1.32z"/></svg>',
 star:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95z"/></svg>',
 swap:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
 share:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/></svg>',
};
const ic=n=>IC[n]||'';

const AR = ['الأحد', 'الاثنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const num = (n) => Number(n).toLocaleString('ar-EG');
const AR_DIG = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
function plateParts(v) {
  let s = String(v || '');
  s = s.replace(/[٠-٩]/g, (c) => AR_DIG[c] || '').replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 1728));
  s = s.replace(/[ً-ْـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  s = s.toUpperCase();
  const letters = (s.match(/[A-Zء-ي]/g) || []).join('');
  const digits = (s.match(/[0-9]/g) || []).join('');
  return { letters, digits };
}
function normPlate(v) {
  const p = plateParts(v);
  return (p.letters ? p.letters.split('').join(' ') : '') + (p.letters && p.digits ? ' ' : '') + p.digits;
}
function plateDigits(v) { return plateParts(v).digits; }
function plateOK(v) {
  const p = plateParts(v);
  return p.letters.length >= 2 && p.letters.length <= 3 && p.digits.length >= 2 && p.digits.length <= 4;
}
function plateBoxes(host, value) {
  if (!host) return;
  const p = plateParts(value);
  const Ls = p.letters.split(''), Ns = p.digits.split('');
  const bx = (k, i, v2) => `<input class="pbx" data-k="${k}" data-i="${i}" value="${v2 || ''}" maxlength="1" inputmode="${k === 'N' ? 'numeric' : 'text'}" autocomplete="off" style="width:30px;height:42px;text-align:center;font-size:16px;font-weight:700;border:1px solid #cfdde7;border-radius:8px;background:#fff;padding:0;color:#0e2a3a">`;
  host.innerHTML = [0, 1, 2].map((i) => bx('L', i, Ls[i])).join('') + '<span style="width:6px"></span>' + [0, 1, 2, 3].map((i) => bx('N', i, Ns[i])).join('');
  const ins = Array.from(host.querySelectorAll('.pbx'));
  const sync = () => {
    const L = ins.filter((x) => x.dataset.k === 'L').map((x) => x.value).join('');
    const N = ins.filter((x) => x.dataset.k === 'N').map((x) => x.value).join('');
    S.plate = normPlate(L + ' ' + N);
    const z = document.querySelector('#e2p'); if (z) z.innerHTML = '';
  };
  ins.forEach((el, idx) => {
    el.oninput = () => {
      let v2 = el.value;
      if (el.dataset.k === 'L') v2 = (v2.match(/[A-Za-zء-ي]/) || [''])[0].toUpperCase();
      else v2 = ((v2.replace(/[٠-٩]/g, (c) => AR_DIG[c] || '').match(/[0-9]/)) || [''])[0];
      el.value = v2;
      sync();
      if (v2 && idx < ins.length - 1) ins[idx + 1].focus();
    };
    el.onkeydown = (e) => {
      if (e.key === 'Backspace' && !el.value && idx > 0) { e.preventDefault(); ins[idx - 1].value = ''; ins[idx - 1].focus(); sync(); }
      else if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); ins[idx - 1].focus(); }
      else if (e.key === 'ArrowRight' && idx < ins.length - 1) { e.preventDefault(); ins[idx + 1].focus(); }
    };
    el.onpaste = (e) => {
      const cd = e.clipboardData || window.clipboardData;
      const t = cd ? cd.getData('text') : '';
      if (!t) return;
      e.preventDefault();
      const q = plateParts(t);
      const L = q.letters.split(''), N = q.digits.split('');
      ins.filter((x) => x.dataset.k === 'L').forEach((x, i) => { x.value = L[i] || ''; });
      ins.filter((x) => x.dataset.k === 'N').forEach((x, i) => { x.value = N[i] || ''; });
      sync();
    };
  });
  sync();
}
const S = { step: 1, lat: null, lon: null, address: '', district: '', grp: '', building: '', floor: '', apt: '', landmark: '', service: null, vehicle: null, addons: [], date: null, slot: null, name: '', phone: '', model: '', plate: '', color: '', notes: '', booking: null, proof: null, ref: '', geo: 'idle', gps: '', addressEdited: false, manualPlace: false, zone: null, discount: 0, coupon: '' };
let C, map, marker, timerId;
let CUST = null, CUST_BOOKINGS = [], GOOGLE_ID = "";
async function api(url, body, method) {
  const r = await fetch(url, body ? { method: method || 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'حصل خطأ'), { status: r.status });
  return j;
}
const fmtTime = (iso) => new Date(iso).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Africa/Cairo' });
const fmtDate = (iso) => new Date(iso).toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Cairo' });
function basePrice() { if (!S.service || !S.vehicle) return 0; return Math.round(S.service.base_price * S.vehicle.multiplier / 10) * 10 + S.addons.reduce((a, id) => a + C.addons.find(x => x.id === id).price, 0); }
function price() { if (!S.service || !S.vehicle) return null; return Math.max(0, basePrice() - (S.discount || 0)); }
const BAR = document.getElementById('bar');
const BSUM = BAR.querySelector('#sumTxt'), BPRICE = BAR.querySelector('#sumPrice'), BNEXT = BAR.querySelector('#next'), BBACK = BAR.querySelector('#back');
// the action bar lives inside the current card (normal page flow), not floating over the page
function bar(show, txt, btn, backShow) {
  if (show) { const cards = document.querySelectorAll('#app .card'); const host = cards[cards.length - 1]; if (host && BAR.parentNode !== host) host.appendChild(BAR); }
  BAR.classList.toggle('hide', !show);
  BSUM.textContent = txt || '';
  const p = price();
  BPRICE.textContent = p ? num(p) + ' جنيه' : '';
  BNEXT.textContent = btn || 'التالي';
  BBACK.classList.toggle('hide', !backShow);
}
function steps(n) { return `<div class="steps">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>`; }
function go(n) { S.step = n; render(); window.scrollTo(0, 0); }

async function boot() {
  wireRevs();
  // count the visit once per page load; fire and forget, never blocks the page
  try {
    const body = JSON.stringify({ ref: document.referrer || '', path: location.pathname || '/', utm: new URLSearchParams(location.search).get('utm_source') || '' });
    if (navigator.sendBeacon) navigator.sendBeacon('/api/visit', new Blob([body], { type: 'application/json' }));
    else fetch('/api/visit', { method: 'POST', headers: { 'content-type': 'application/json' }, body, keepalive: true }).catch(() => { });
  } catch (e) { }
  C = await api('/api/config'); $('#brand').innerHTML = ic('car') + ' <span>' + C.brand + '</span>'; document.title = C.brand + ' | غسيل عربيات لحد باب بيتك';
  S.date = C.today;
  GOOGLE_ID = C.google_client_id || '';
  try { const me = await api('/api/customer/me'); CUST = me.customer || null; CUST_BOOKINGS = me.bookings || []; } catch (e) { CUST = null; }
  if (CUST) { if (!S.name) S.name = CUST.name || ''; if (!S.phone) S.phone = CUST.phone || ''; paintCustPill(); }
  if (!S.branch && C.branches && C.branches.length) S.branch = C.branches[0].id;
  const bl = $('#brandLink'); if (bl) bl.onclick = (e) => { e.preventDefault(); clearInterval(timerId); Object.assign(S, { step: 1, slot: null, booking: null }); if (location.hash) location.hash = ''; else render(); window.scrollTo(0, 0); };
  window.addEventListener('hashchange', route); route();
  loadVisits();
}

function branchServices() {
  const b = (C.branches || []).find((x) => x.id === S.branch);
  if (!b || !b.services || !b.services.length) return C.services;
  return C.services.filter((s) => b.services.includes(s.id));
}
function paintCustPill() {
  try {
    const box = document.querySelector('.topbtns');
    if (!box) return;
    const old = document.querySelector('#custPill');
    if (old) old.remove();
    const om = document.querySelector('#custMenu'); if (om) om.remove();
    if (!CUST) return;
    const nm = (CUST.name || '').trim();
    const short = nm.split(/\s+/)[0] || nm;
    const initial = nm ? nm.charAt(0) : '؟';
    const s = document.createElement('span');
    s.id = 'custPill';
    s.className = 'custPill';
    s.innerHTML =
      '<button type="button" class="custAva" id="custAva" aria-label="بروفايلي">' +
        (CUST.avatar ? '<img src="' + esc(CUST.avatar) + '" alt="">' : '<b>' + esc(initial) + '</b>') +
      '</button>' +
      '<span class="custName" id="custName">' + esc(short) + '</span>';
    box.appendChild(s);

    const closeMenu = () => { const m = document.querySelector('#custMenu'); if (m) m.remove(); };

    s.querySelector('#custAva').onclick = (e) => {
      e.stopPropagation();
      if (document.querySelector('#custMenu')) { closeMenu(); return; }
      const r = e.currentTarget.getBoundingClientRect();
      const m = document.createElement('div');
      m.id = 'custMenu';
      m.innerHTML =
        '<div class="cmHead">' +
          '<span class="cmAva">' + (CUST.avatar ? '<img src="' + esc(CUST.avatar) + '" alt="">' : '<b>' + esc(initial) + '</b>') + '</span>' +
          '<span class="cmWho"><b id="cmName">' + esc(nm || 'حسابي') + '</b>' +
            (CUST.email && /@/.test(CUST.email) && !/lamaa/i.test(CUST.email) && !/^\d{8,}@/.test(CUST.email) ? '<small dir="ltr">' + esc(CUST.email) + '</small>' : '') +
            (CUST.phone ? '<small dir="ltr">' + esc(CUST.phone) + '</small>' : '') + '</span>' +
        '</div>' +
        '<button type="button" class="cmItem" id="cmEditName">تعديل الاسم</button>' +
        '<div class="cmForm hide" id="cmNameForm"><input id="cmNameIn" maxlength="80" placeholder="اسمك"><div class="cmRow"><button type="button" class="cmSave" id="cmNameSave">حفظ</button><button type="button" class="cmCancel" id="cmNameCancel">إلغاء</button></div></div>' +
        '<button type="button" class="cmItem" id="cmPhoto">تغيير الصورة</button>' +
        '<input type="file" id="cmFile" accept="image/*" style="display:none">' +
        '<div class="cmMsg hide" id="cmMsg"></div>' +
        '<button type="button" class="cmOut" id="cmOut">تسجيل الخروج</button>';
      document.body.appendChild(m);
      const mw = m.getBoundingClientRect().width || 240;
      const left = Math.min(Math.max(8, Math.round(r.left)), Math.max(8, Math.round(window.innerWidth - mw - 8)));
      m.style.top = Math.round(r.bottom + 8) + 'px';
      m.style.left = left + 'px';

      const say = (t, bad) => { const el = m.querySelector('#cmMsg'); el.textContent = t; el.className = 'cmMsg' + (bad ? ' bad' : ''); };
      const save = async (payload) => {
        try {
          const r2 = await api('/api/customer/profile', payload);
          CUST = r2.customer || CUST;
          paintCustPill();
          return true;
        } catch (err) { const msg = (err && err.message) ? err.message : ''; say(msg && !/^HTTP /.test(msg) ? msg : 'مقدرناش نحفظ التعديل، جرّب تاني', true); return false; }
      };

      const nf = m.querySelector('#cmNameForm'), ni = m.querySelector('#cmNameIn');
      m.querySelector('#cmEditName').onclick = () => {
        nf.classList.toggle('hide');
        if (!nf.classList.contains('hide')) { ni.value = nm; ni.focus(); }
      };
      m.querySelector('#cmNameCancel').onclick = () => nf.classList.add('hide');
      m.querySelector('#cmNameSave').onclick = async () => {
        const v = ni.value.trim();
        if (v.length < 2) { say('اكتب اسمك (حرفين على الأقل)', true); return; }
        if (await save({ name: v })) { closeMenu(); }
      };

      const file = m.querySelector('#cmFile');
      m.querySelector('#cmPhoto').onclick = () => file.click();
      file.onchange = () => {
        const f = file.files && file.files[0];
        if (!f) return;
        if (!/^image\//.test(f.type) && !/\.(heic|heif)$/i.test(f.name || '')) { say('اختار صورة (JPG أو PNG)', true); return; }
        const img = new Image();
        const url = URL.createObjectURL(f);
        img.onload = async () => {
          try {
            const S2 = 160;
            const cv = document.createElement('canvas');
            cv.width = S2; cv.height = S2;
            const ctx = cv.getContext('2d');
            const side = Math.min(img.width, img.height);
            ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, S2, S2);
            const data = cv.toDataURL('image/jpeg', 0.82);
            if (await save({ avatar: data })) { closeMenu(); }
          } catch (e) { say('مقدرناش نجهز الصورة', true); }
          URL.revokeObjectURL(url);
        };
        img.onerror = () => { const heic = /\.hei[cf]$/i.test(f.name || '') || /heic|heif/i.test(f.type || ''); say(heic ? 'صور الآيفون بصيغة HEIC مش مدعومة في المتصفح. من الآيفون: الإعدادات ← الكاميرا ← التنسيقات ← "الأكثر توافقاً"، أو اختار صورة PNG/JPG.' : 'الصورة مش مقروءة، جرّب صورة تانية (JPG أو PNG).', true); URL.revokeObjectURL(url); };
        img.src = url;
      };

      m.querySelector('#cmOut').onclick = async () => {
        closeMenu();
        try { await api('/api/customer/logout', {}); } catch (err) { }
        CUST = null; CUST_BOOKINGS = []; paintCustPill(); render();
      };

      setTimeout(() => {
        document.addEventListener('click', function onDoc(ev) {
          if (!m.contains(ev.target)) { m.remove(); document.removeEventListener('click', onDoc); }
        });
      }, 0);
    };
  } catch (e) { }
}

function eyeify(root) {
  (root || document).querySelectorAll('input[type=password]').forEach((inp) => {
    if (inp.dataset.eye) return;
    inp.dataset.eye = '1';
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative';
    inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(inp);
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '👁';
    b.setAttribute('aria-label', 'إظهار الباسورد');
    b.style.cssText = 'position:absolute;left:8px;top:50%;transform:translateY(-50%);background:none;border:0;font-size:18px;cursor:pointer;opacity:.65';
    b.onclick = () => { const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; b.style.opacity = show ? '1' : '.65'; };
    wrap.appendChild(b);
  });
}
const G_SVG = '<svg class="gico" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true" focusable="false"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
function googleBlock() {
  return `<a class="gbtn" href="/api/customer/google/start" rel="nofollow">${G_SVG}<span>المتابعة بحساب جوجل</span></a><div class="ordiv"><i></i><span>أو</span><i></i></div>`;
}
function authScreen(a) {
  const mode = (S.authMode = S.authMode || 'signup');
  const tabBtn = (m, l) => `<button type="button" class="btn ${mode === m ? '' : 'sec'} sm" data-auth="${m}">${l}</button>`;
  a.innerHTML = `<div class="card"><h2>${ic('user')} حسابك عندنا</h2>
  <div class="muted" style="margin-bottom:10px">الحجز بقى بحساب: تعمل حساب مرة واحدة، وكل حجوزاتك تبقى محفوظة تحت اسمك وتقدر تتابعها في أي وقت.</div>
  <div class="row" style="gap:8px;margin-bottom:12px">${tabBtn('signup', 'حساب جديد')}${tabBtn('login', 'عندي حساب')}</div>
  ${GOOGLE_ID ? googleBlock() : ''}
  ${mode === 'signup' ? `
    <label>الاسم</label><input id="au_n" autocomplete="name" value="${esc(S.name || '')}">
    <label>الإيميل</label><input id="au_e" dir="ltr" inputmode="email" autocomplete="username" placeholder="name@example.com">
    <label>رقم الموبايل (واتساب)</label><input id="au_p" dir="ltr" inputmode="tel" placeholder="01012345678" value="${esc(S.phone || '')}">
    <label>الباسورد (٨ حروف على الأقل)</label><input id="au_w" type="password" autocomplete="new-password">
    <label style="display:flex;align-items:center;gap:8px;margin-top:10px"><input type="checkbox" id="au_rem" checked style="width:auto"> فاكرني (تفضل داخل ٣٠ يوم)</label>
    <div id="au_err"></div>
    <button class="btn" id="au_go" style="margin-top:12px">اعمل الحساب وابدأ الحجز</button>`
  : `
    <label>الإيميل</label><input id="au_e" dir="ltr" inputmode="email" autocomplete="username" placeholder="name@example.com">
    <label>الباسورد</label><input id="au_w" type="password" autocomplete="current-password">
    <label style="display:flex;align-items:center;gap:8px;margin-top:10px"><input type="checkbox" id="au_rem" checked style="width:auto"> فاكرني (تفضل داخل ٣٠ يوم)</label>
    <div id="au_err"></div>
    <button class="btn" id="au_go" style="margin-top:12px">دخول</button>
    <div style="text-align:center;margin-top:10px"><a href="#" id="au_forgot" style="font-size:14px">نسيت الباسورد؟</a></div>`}
  <div class="muted" style="margin-top:12px;font-size:13px">عندك حجز وعايز تتابعه من غير حساب؟ <a href="#track">تابع حجزك بالكود أو الموبايل</a></div></div>`;
  bar(false, '', '', false);
  a.querySelectorAll('[data-auth]').forEach((b) => { b.onclick = () => { S.authMode = b.dataset.auth; render(); }; });
  const err2 = (m) => { const el = a.querySelector('#au_err'); if (el) el.innerHTML = `<div class="msg err">${esc(m)}</div>`; };
  try { const ge = new URLSearchParams(location.search).get('gerr'); if (ge) { const el = a.querySelector('#au_err'); if (el) el.innerHTML = `<div class="msg err">مش قدرنا نكمل الدخول بجوجل (${esc(ge)}). جرّب تاني.</div>`; history.replaceState(null, '', location.pathname); } } catch (e) { }
  const remember = () => { const c = a.querySelector('#au_rem'); return c ? c.checked : true; };
  a.querySelector('#au_go').onclick = async () => {
    const email = a.querySelector('#au_e').value.trim(), pw = a.querySelector('#au_w').value;
    try {
      let r;
      if (mode === 'signup') {
        const name = a.querySelector('#au_n').value.trim(), phone = a.querySelector('#au_p').value.trim();
        if (name.length < 2) return err2('اكتب اسمك');
        r = await api('/api/customer/signup', { name, email, phone, password: pw, remember: remember() });
      } else {
        r = await api('/api/customer/login', { email, password: pw, remember: remember() });
      }
      CUST = r.customer; S.name = CUST.name || S.name; S.phone = CUST.phone || S.phone;
      paintCustPill(); render(); window.scrollTo(0, 0);
    } catch (e) {
      if (mode === 'signup' && /متسجل|بالفعل|موجود/.test(e.message || '')) {
        S.authMode = 'login'; S.authEmail = email; render();
        const el = document.querySelector('#au_err');
        if (el) el.innerHTML = '<div class="msg err">الإيميل ده متسجل عندنا بالفعل — سجّل الدخول</div>';
        const em2 = document.querySelector('#au_e'); if (em2) em2.value = email;
        const pw2 = document.querySelector('#au_w'); if (pw2) pw2.focus();
        return;
      }
      err2(e.message);
    }
  };
  const fg = a.querySelector('#au_forgot');
  if (fg) fg.onclick = async (ev) => {
    ev.preventDefault();
    const email = (a.querySelector('#au_e').value || S.authEmail || '').trim();
    try {
      const r = await api('/api/customer/forgot', { email });
      const box = a.querySelector('#au_err');
      if (box) box.innerHTML = '<div class="msg info">ابعتلنا على واتساب وهنعملك باسورد جديد في دقايق. ' + (r.whatsapp ? '<a href="' + r.whatsapp + '" target="_blank" rel="noopener">افتح واتساب</a>' : '') + '</div>';
    } catch (e) { err2(e.message); }
  };
  if (S.authEmail) { const em3 = a.querySelector('#au_e'); if (em3) em3.value = S.authEmail; }
  eyeify(a);
}
function initGoogle(a) {
  const start = () => {
    try {
      google.accounts.id.initialize({ client_id: GOOGLE_ID, callback: async (resp) => {
        try {
          const r = await api('/api/customer/google', { credential: resp.credential });
          CUST = r.customer; S.name = CUST.name || S.name; S.phone = CUST.phone || S.phone;
          paintCustPill(); render(); window.scrollTo(0, 0);
        } catch (e) { const el = a.querySelector('#au_err'); if (el) el.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
      } });
      const host = a.querySelector('#gbtn');
      if (host) { const w = Math.round(host.getBoundingClientRect().width || 0) || Math.min(420, (window.innerWidth || 360) - 60); google.accounts.id.renderButton(host, { theme: 'outline', size: 'large', text: 'continue_with', locale: 'ar', width: w }); }
    } catch (e) { }
  };
  if (window.google && google.accounts) return start();
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.async = true; s.onload = start;
  document.head.appendChild(s);
}
function route() { clearInterval(timerId); const h = location.hash; if (h.startsWith('#pay/')) return payScreen(h.slice(5)); if (h.startsWith('#b/')) return trackScreen(h.slice(3)); if (h === '#track') return lookupScreen(); render(); }

function render() {
  const a = $('#app');
  if (!CUST) return authScreen(a);
  if (S.step === 1) {
    a.innerHTML = steps(1) + `<div class="card"><h2>${ic('pin')} فين العربية؟</h2><div class="muted" style="margin-bottom:8px">حرّك الدبوس على مكانك بالظبط، أو دوس "مكاني الحالي". بنوصلك جوه ${esc(C.area.name)} بس.</div>${(C.branches && C.branches.length > 1) ? `<label>الفرع</label><div class="row" style="gap:8px;margin-bottom:10px">${C.branches.map((b) => `<button type="button" class="btn ${S.branch === b.id ? '' : 'sec'} sm" data-br="${b.id}">${esc(b.name)}</button>`).join('')}</div>` : ''}<div id="map"></div><div id="locState"></div>
    <button class="btn sec" id="loc" style="margin-top:10px"><span id="locIc">${ic('locate')}</span> <span id="locTx">مكاني الحالي</span></button>
    <div id="gpsState"></div>
    <div class="pasteBox"><label for="pasteIn">أو الصق لينك المكان من واتساب / جوجل ماب</label>
      <div class="pasteRow"><input id="pasteIn" dir="auto" placeholder="maps.app.goo.gl/… أو اسم المكان"><button type="button" class="btn sec sm" id="pasteGo">حدد</button></div>
      <div id="pasteMsg"></div></div>
    <div class="addr">
      <div id="addrCard" class="addrCard hide">
        <div class="acTop"><span class="acLbl">عنوانك</span><button type="button" class="linkBtn" id="acEdit">عدّل</button></div>
        <div id="acLine" class="acLine">—</div>
      </div>
      <div id="manualWrap" class="hide">
        <div class="row"><div><label>المرحلة / الحي</label><select id="f_dist">${['', ...Array.from({ length: 16 }, (_, i) => 'B' + (i + 1)), 'تاني'].map(v => `<option value="${v}" ${S.district === v ? 'selected' : ''}>${v === '' ? 'اختار المرحلة' : v === 'تاني' ? 'حي تاني (اكتبه تحت)' : v}</option>`).join('')}</select></div>
        <div><label>الجروب</label><input id="f_grp" inputmode="numeric" placeholder="٥" value="${esc(S.grp)}"></div></div>
        <div id="otherWrap" class="hide"><label>اسم الحي</label><input id="f_other" placeholder="اكتب اسم الحي" value=""></div>
      </div>
      <div id="autoHint" class="autoHint"></div>
      <label>رقم العمارة</label>
      <input id="f_bld" class="bignum" inputmode="numeric" placeholder="مثال: ٣٩" value="${esc(S.building)}">
      <button type="button" class="linkBtn" id="detBtn">زوّد تفاصيل (اختياري)</button>
      <div id="detWrap" class="hide">
        <div class="row"><div><label>الدور</label><input id="f_flr" inputmode="numeric" placeholder="مثال: ٢" value="${esc(S.floor)}"></div><div><label>الشقة / الوحدة</label><input id="f_apt" inputmode="numeric" placeholder="مثال: ١٢" value="${esc(S.apt)}"></div></div>
        <label>علامة مميزة قريبة</label><input id="f_lm" placeholder="جنب مسجد… / أمام سوبر ماركت…" value="${esc(S.landmark)}">
      </div>
    </div>
    <div id="aprev" class="msg info"></div><div id="e1"></div></div>
`;
    bar(true, 'الخطوة ١ من ٤', 'التالي: العربية والخدمة', false); initMap(); wirePaste();
    document.querySelectorAll('[data-br]').forEach((btn) => { btn.onclick = () => { S.branch = btn.dataset.br; S.service = null; S.slot = null; S.addons = []; render(); }; });
    const locBtn = $('#loc');
    locBtn.onclick = () => {
      if (!navigator.geolocation) return locErr('المتصفح مش بيدعم تحديد الموقع. حط الدبوس بإيدك على الخريطة.');
      S.gps = 'loading'; drawGps();
      navigator.geolocation.getCurrentPosition(
        (p) => {
          S.gps = 'ok'; drawGps();
          setPin(p.coords.latitude, p.coords.longitude, true);
          if (p.coords.accuracy > 200) locErr(`دقة تحديد الموقع ضعيفة (حوالي ${Math.round(p.coords.accuracy)} متر). حرّك الدبوس على مكانك بالظبط.`, true);
        },
        (e) => {
          S.gps = 'fail'; drawGps();
          locErr(e.code === 1 ? 'انت رفضت تحديد الموقع. من إعدادات المتصفح اسمح للموقع يعرف مكانك، أو حط الدبوس بإيدك على الخريطة.' : 'مقدرناش نجيب مكانك دلوقتي. حط الدبوس بإيدك على الخريطة.');
        },
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
      );
    };
    const ae = $('#acEdit'); if (ae) ae.onclick = () => { editAddr = !editAddr; addrPrev(); };
    const db = $('#detBtn'); if (db) db.onclick = () => { const w = $('#detWrap'); if (w) w.classList.toggle('hide'); db.textContent = w && !w.classList.contains('hide') ? 'اقفل التفاصيل' : 'زوّد تفاصيل (اختياري)'; };
    const BIND = { f_grp: 'grp', f_bld: 'building', f_flr: 'floor', f_apt: 'apt', f_lm: 'landmark' };
    for (const [id, key] of Object.entries(BIND)) { const el = $('#' + id); if (el) el.oninput = () => { S[key] = el.value; if (key === 'grp') S.manualPlace = true; addrPrev(); }; }
    const ds = $('#f_dist');
    if (ds) ds.onchange = () => {
      S.district = ds.value === 'تاني' ? '' : ds.value; S.manualPlace = true;
      $('#otherWrap').classList.toggle('hide', ds.value !== 'تاني');
      if (ds.value === 'تاني') setTimeout(() => $('#f_other').focus(), 50);
      addrPrev();
    };
    const ot = $('#f_other'); if (ot) ot.oninput = () => { S.district = ot.value.trim(); S.manualPlace = true; addrPrev(); };
    if (S.district && !/^B\d+$/.test(S.district)) { if (ds) ds.value = 'تاني'; $('#otherWrap').classList.remove('hide'); if (ot) ot.value = S.district; }
    addrPrev();
    locState();
    $('#next').onclick = () => {
      if (S.lat == null) return locErr('حط الدبوس على مكانك الأول.');
      if (!inPoly(S.lat, S.lon)) return locErr(C.area.msg);
      if (!S.district) { editAddr = true; addrPrev(); return locErr('اختار المرحلة والجروب (B1، B2...)'); }
      if (!String(S.grp).trim() && !S.zone) { editAddr = true; addrPrev(); return locErr('اكتب رقم الجروب'); }
      if (!String(S.building).trim()) { addrPrev(); const b = $('#f_bld'); if (b) b.focus(); return locErr('اكتب رقم العمارة بس وهو اللي ناقص'); }
      go(2);
    };
  } else if (S.step === 2) {
    a.innerHTML = steps(2) + `<div class="card"><h2>${ic('car')} نوع العربية</h2>${C.vehicles.map(v => `<button class="opt ${S.vehicle?.id === v.id ? 'sel' : ''}" data-v="${v.id}"><span class="n">${esc(v.name)}</span></button>`).join('')}
    <label>اسم العربية / الموديل (إجباري)</label><input id="model" placeholder="مثال: هيونداي إلنترا" value="${esc(S.model)}"><label>لون العربية (اختياري)</label><input id="color" placeholder="مثال: أبيض" value="${esc(S.color)}"><label>رقم اللوحة (إجباري)</label><div style="display:flex;gap:8px;align-items:center"><div id="plBox" style="flex:1;min-width:0;display:flex;gap:3px;align-items:center;direction:rtl"></div><img src="/img/plate-guide.jpg" alt="مثال لوحة مصرية: ن ط ب ٣٩٥" width="88" height="47" loading="lazy" style="flex:0 0 88px;width:88px;height:47px;border-radius:8px;object-fit:cover;border:1px solid #dbe7ee"></div><div class="muted" style="font-size:13px">حرف في كل خانة، وبعدهم رقم في كل خانة — زي المثال.</div><div id="e2p"></div></div>
    <div class="card"><h2>${ic('sponge')} الخدمة</h2><div id="svc"></div><div id="adds"></div><div id="e2"></div></div>`;
    const draw = () => {
      $('#svc').innerHTML = branchServices().length ? branchServices().map(s => { const p = S.vehicle ? Math.round(s.base_price * S.vehicle.multiplier / 10) * 10 : s.base_price; return `<button class="opt ${S.service?.id === s.id ? 'sel' : ''}" data-s="${s.id}"><span><span class="n">${esc(s.name)}</span><br><span class="d">${esc(s.description)} · حوالي ${num(s.duration_min)} دقيقة</span></span><span class="pr">${S.vehicle ? '' : 'من '}${num(p)} جنيه</span></button>`; }).join('') : '<div class="msg info">الخدمات لسه بتتظبط. كلمنا على واتساب ونحجزلك.</div>';
      $('#adds').innerHTML = C.addons.length ? `<h3>إضافات</h3>` + C.addons.map(x => `<button class="opt ${S.addons.includes(x.id) ? 'sel' : ''}" data-a="${x.id}"><span class="n">${esc(x.name)}</span><span class="pr">+${num(x.price)}</span></button>`).join('') : '';
      document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { S.service = C.services.find(s => s.id == b.dataset.s); S.slot = null; S.discount = 0; S.coupon = ''; draw(); upd(); });
      document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const id = +b.dataset.a; S.addons = S.addons.includes(id) ? S.addons.filter(x => x !== id) : [...S.addons, id]; S.slot = null; S.discount = 0; S.coupon = ''; draw(); upd(); });
    };
    const upd = () => bar(true, 'الخطوة ٢ من ٤', 'التالي: الميعاد', true);
    document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { S.vehicle = C.vehicles.find(v => v.id == b.dataset.v); S.slot = null; document.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('sel', x === b)); draw(); upd(); });
    draw(); upd();
    $('#model').oninput = (e) => S.model = e.target.value; $('#color').oninput = (e) => S.color = e.target.value; plateBoxes($('#plBox'), S.plate);
    $('#back').onclick = () => go(1);
    $('#next').onclick = () => { if (!S.vehicle) return err('e2', 'اختار نوع العربية'); if (!S.service) return err('e2', 'اختار الخدمة'); if (String(S.model || '').trim().length < 2) return err('e2p', 'اكتب اسم/موديل العربية'); if (!plateOK(S.plate)) return err('e2p', 'رقم لوحة العربية مطلوب — حروف وأرقام زي: ن ط ب ٣٩٥'); S.plate = normPlate(S.plate); go(3); };
  } else if (S.step === 3) {
    const days = []; for (let i = 0; i <= C.max_days_ahead; i++) { const d = new Date(C.today + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + i); days.push({ iso: d.toISOString().slice(0, 10), dow: d.getUTCDay(), n: d.getUTCDate() }); }
    a.innerHTML = steps(3) + `<div class="card"><h2>${ic('cal')} اليوم والميعاد</h2><div class="days">${days.map(d => `<div class="day ${S.date === d.iso ? 'sel' : ''}" data-d="${d.iso}"><small>${AR[d.dow]}</small><b>${num(d.n)}</b></div>`).join('')}</div><div id="slots" class="muted" style="margin-top:10px">بندوّر على المواعيد المتاحة…</div><div id="e3"></div></div>`;
    bar(true, 'الخطوة ٣ من ٤', 'التالي: بياناتك', true);
    document.querySelectorAll('.day').forEach(d => d.onclick = () => { S.date = d.dataset.d; S.slot = null; document.querySelectorAll('.day').forEach(x => x.classList.toggle('sel', x === d)); loadSlots(); });
    loadSlots();
    $('#back').onclick = () => go(2);
    $('#next').onclick = () => S.slot ? go(4) : err('e3', 'اختار ميعاد');
  } else if (S.step === 4) {
    a.innerHTML = steps(4) + `<div class="card"><h2>${ic('user')} بياناتك</h2><label>الاسم</label><input id="nm" value="${esc(S.name)}" autocomplete="name"><label>رقم الموبايل (واتساب)</label><input id="ph" inputmode="tel" placeholder="01012345678" value="${esc(S.phone)}" autocomplete="tel"><label>ملاحظات للفني (اختياري)</label><textarea id="nt" rows="2">${esc(S.notes)}</textarea><div id="e4"></div></div>
    <div class="card"><h2>${ic('list')} ملخص الحجز</h2><div class="kv"><span>الخدمة</span><b>${esc(S.service.name)}</b></div><div class="kv"><span>العربية</span><b>${esc(S.vehicle.name)}</b></div>${S.addons.length ? `<div class="kv"><span>إضافات</span><b>${S.addons.map(id => esc(C.addons.find(x => x.id === id).name)).join('، ')}</b></div>` : ''}<div class="kv"><span>الميعاد</span><b>${esc(fmtDate(S.slot.start))} - ${esc(fmtTime(S.slot.start))}</b></div><div class="kv"><span>العنوان</span><b style="max-width:60%;text-align:left">${esc(composeClient())}${S.addressEdited && S.address ? ' · ' + esc(S.address) : ''}</b></div>${S.discount ? `<div class="kv"><span>خصم (${esc(S.coupon)})</span><b style="color:var(--ok)">- ${num(S.discount)} جنيه</b></div>` : ''}<div class="kv"><span>الإجمالي</span><b id="tot">${num(price())} جنيه</b></div><div class="kv" style="align-items:center"><span>كود خصم</span><b style="display:flex;gap:6px;align-items:center"><input id="cpn" placeholder="كود الخصم" dir="ltr" style="max-width:130px;padding:9px 10px" value="${esc(S.coupon)}"><button type="button" class="btn sm sec" id="cpb" style="width:auto">تطبيق</button></b></div><div id="cpmsg"></div><p class="muted">${esc(C.terms)}</p></div>`;
    bar(true, 'الخطوة ٤ من ٤', 'احجز وكمّل الدفع', true);
    $('#cpb').onclick = async () => {
      const code = $('#cpn').value.trim();
      if (!code) return;
      try {
        const r = await api('/api/coupon', { code, price: basePrice() });
        S.discount = r.discount; S.coupon = r.code;
        $('#cpmsg').innerHTML = `<div class="msg ok">الكود اتطبق: خصم ${num(r.discount)} جنيه</div>`;
        $('#tot').textContent = num(r.total) + ' جنيه';
        bar(true, 'الخطوة ٤ من ٤', 'احجز وكمّل الدفع', true);
      } catch (e) { S.discount = 0; S.coupon = ''; $('#cpmsg').innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
    };
    $('#back').onclick = () => go(3);
    $('#next').onclick = async () => {
      S.name = $('#nm').value; S.phone = $('#ph').value; S.notes = $('#nt').value;
      if (S.name.trim().length < 2) return err('e4', 'اكتب اسمك');
      if (!/^(\+?20|0)?1[0125]\d{8}$/.test(S.phone.replace(/[\s-]/g, ''))) return err('e4', 'رقم الموبايل لازم يبقى مصري صح، مثال 01012345678');
      if (String(S.model || '').trim().length < 2 || !plateOK(S.plate)) { go(2); return err('e2p', 'اسم العربية ورقم اللوحة مطلوبين'); }
      $('#next').disabled = true;
      try {
        const r = await api('/api/bookings', { name: S.name, phone: S.phone, lat: S.lat, lon: S.lon, address: S.addressEdited ? S.address : '', district: S.district, grp: S.grp, building: S.building, floor: S.floor, apt: S.apt, landmark: S.landmark, service_id: S.service.id, vehicle_id: S.vehicle.id, addon_ids: S.addons, car_model: S.model, car_color: S.color, car_plate: S.plate, notes: S.notes, start: S.slot.start, coupon: S.coupon, branch: S.branch || '' });
        sessionStorage.setItem('ph_' + r.code, S.phone); location.hash = '#pay/' + r.code;
      } catch (e) { err('e4', e.message); $('#next').disabled = false; if (e.status === 409) { S.slot = null; setTimeout(() => go(3), 1800); } }
    };
  }
}
function err(id, m) { const e = $('#' + id); if (e) e.innerHTML = `<div class="msg err">${esc(m)}</div>`; }
async function loadSlots() {
  const box = $('#slots'); box.innerHTML = 'بندوّر على المواعيد المتاحة…';
  try {
    const r = await api('/api/slots', { date: S.date, service_id: S.service.id, vehicle_id: S.vehicle.id, addon_ids: S.addons });
    if (!r.slots.length) { box.innerHTML = '<div class="msg info">' + (r.no_staff ? 'لسه مفيش فنيين متاحين للحجز. كلمنا على واتساب.' : 'مفيش مواعيد فاضية في اليوم ده. جرب يوم تاني.') + '</div>'; return; }
    box.className = 'slots'; box.innerHTML = r.slots.map(s => `<div class="slot ${S.slot?.start === s.start ? 'sel' : ''}" data-s="${s.start}">${esc(fmtTime(s.start))}</div>`).join('');
    box.querySelectorAll('.slot').forEach(el => el.onclick = () => { S.slot = { start: el.dataset.s }; box.querySelectorAll('.slot').forEach(x => x.classList.toggle('sel', x === el)); });
  } catch (e) { box.className = 'muted'; box.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
}
function closeRevs() { const m = $('#revsModal'); if (m) m.remove(); document.body.style.overflow = ''; }
async function openRevs() {
  closeRevs();
  const m = document.createElement('div');
  m.className = 'modal'; m.id = 'revsModal';
  m.innerHTML = `<div class="card" role="dialog" aria-modal="true" aria-label="آراء عملاء لمعة مدينتي">
    <div class="acTop"><h3 style="margin:0">${ic('star')} آراء عملاء لمعة مدينتي</h3><button type="button" class="linkBtn" id="revsX" aria-label="اقفل">اقفل</button></div>
    <div id="revsBody"><div class="msg info"><span class="sp"></span> بنجيب الآراء…</div></div></div>`;
  document.body.appendChild(m); document.body.style.overflow = 'hidden';
  m.onclick = (e) => { if (e.target === m) closeRevs(); };
  $('#revsX').onclick = closeRevs;
  const body = $('#revsBody');
  try {
    const r = await api('/api/reviews');
    if (!r || !r.count) { body.innerHTML = `<div class="msg info">لسه مفيش آراء متسجلة. أول رأي هيبقى منك بعد ما نخلص غسيل عربيتك.</div>`; return; }
    body.innerHTML = r.items.map(i => `<div class="rv"><b>${'★'.repeat(i.rating)}</b> <span class="muted">${esc(i.name)} · ${esc(i.service)}</span>${i.review ? `<div>${esc(i.review)}</div>` : ''}</div>`).join('');
  } catch (e) { body.innerHTML = `<div class="msg err">${esc(e.message || 'مقدرناش نجيب الآراء دلوقتي')}</div>`; }
}
async function loadVisits() {
  try {
    const r = await api('/api/visits/today');
    const pill = $('#visitPill'), n = $('#visitN');
    const total = Number(r && (r.n || r.total)) || 0;
    if (!pill || !n || !total) return;
    n.textContent = num(total);
    pill.title = 'زوار الموقع: ' + num(total);
    pill.classList.remove('hide');
  } catch (e) { }
}
function wireRevs() {
  const b = $('#revsBtn'); if (b) b.onclick = openRevs;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeRevs(); });
}
function metersToPoly(lat, lon, p) {
  const R = 6378137, rad = Math.PI / 180, kx = Math.cos(lat * rad) * R;
  const px = lon * rad * kx, py = lat * rad * R;
  let best = Infinity;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const ax = p[j][1] * rad * kx, ay = p[j][0] * rad * R, bx = p[i][1] * rad * kx, by = p[i][0] * rad * R;
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
    if (d < best) best = d;
  }
  return best;
}
function inPoly(lat, lon) { const p = C.area.poly; let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const yi = p[i][0], xi = p[i][1], yj = p[j][0], xj = p[j][1]; if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) c = !c; } return c || metersToPoly(lat, lon, p) <= 180; }
const payLabel = (b) => b.payment_status === 'paid' ? 'مدفوع' : b.payment_status === 'awaiting_check' ? 'إنستا باي — مستني تأكيد' : b.payment_method === 'instapay' ? 'إنستا باي' : 'كاش للفني بعد الخدمة';
function waText(b) {
  return ['تأكيد حجز ' + C.brand + ' — كود ' + b.code, 'الاسم: ' + b.name, 'الخدمة: ' + b.service, 'العربية: ' + b.vehicle,
    'الميعاد: ' + fmtDate(b.start) + ' الساعة ' + fmtTime(b.start), 'العنوان: ' + b.address, 'المبلغ: ' + b.price + ' جنيه',
    'الدفع: ' + payLabel(b), b.employee ? 'الفني: ' + b.employee : ''].filter(Boolean).join('\n');
}
const waHref = (num, txt) => 'https://wa.me/' + String(num).replace(/\D/g, '').replace(/^0/, '20') + '?text=' + encodeURIComponent(txt);
function distKm(a, b, c, d) { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); }
function drawGps() {
  const el = $('#gpsState'), tx = $('#locTx'), ic0 = $('#locIc');
  if (!el) return;
  if (S.gps === 'loading') { if (tx) tx.textContent = 'بندوّر على مكانك…'; if (ic0) ic0.innerHTML = '<span class="sp"></span>'; el.innerHTML = ''; }
  else { if (tx) tx.textContent = 'مكاني الحالي'; if (ic0) ic0.innerHTML = ic('locate'); el.innerHTML = S.gps === 'ok' ? '<div class="msg ok">عرفنا مكانك. لو الدبوس مش على المكان بالظبط حرّكه بإيدك.</div>' : ''; }
}
function locErr(m, soft) {
  const e = $('#e1'); if (e) e.innerHTML = `<div class="msg ${soft ? 'info' : 'err'}">${esc(m)}</div>`;
}
function insideNow() { return S.lat != null && inPoly(S.lat, S.lon); }
function composeClient() {
  const p = [S.district, S.grp ? 'جروب ' + S.grp : '', S.building ? 'عمارة ' + S.building : '', S.floor ? 'دور ' + S.floor : '', S.apt ? 'شقة ' + S.apt : '', S.landmark].filter(Boolean);
  return (p.length ? p.join(' · ') + ' · ' : '') + 'مدينتي';
}
let editAddr = false;
function addrPrev() {
  const card = $('#addrCard'), line = $('#acLine'), man = $('#manualWrap'), hint = $('#autoHint');
  const bld = String(S.building || '').trim();
  const hasPlace = !!(S.district && (String(S.grp || '').trim() || S.zone));
  if (card) card.classList.toggle('hide', !S.lat);
  if (line) line.textContent = (hasPlace || insideNow()) ? composeClient() : (S.district ? S.district + ' · مدينتي' : '—');
  if (man) man.classList.toggle('hide', !(editAddr || (S.lat != null && !hasPlace)));
  const mark = (id, bad) => { const el = $('#' + id); if (el) el.classList.toggle('bad', bad); };
  mark('f_dist', !S.district); mark('f_grp', !String(S.grp).trim()); mark('f_bld', !bld);
  const box = $('#aprev');
  if (box) {
    if (S.lat != null && !bld) { box.className = 'msg info'; box.innerHTML = 'ناقص رقم العمارة بس، وهو اللي الفني بيلاقي بيه الباب.'; }
    else if (S.lat != null && !hasPlace && insideNow()) { box.className = 'msg info'; box.innerHTML = 'المكان جوه مدينتي، بس OSM مفيهوش اسم مرحلة هنا. اكتب رقم العمارة وأي علامة مميزة، والعنوان هيبقى مدينتي.'; }
    else if (S.lat != null && !hasPlace) { box.className = 'msg info'; box.innerHTML = 'اختار المرحلة والجروب من تحت، وبعدها كل حاجة هتتكتب لوحدها.'; }
    else if (S.lat != null) { box.className = 'msg ok'; box.innerHTML = ''; }
    else { box.className = 'msg info'; box.innerHTML = ''; }
  }
  locState();
}
function locState() {
  const el = $('#locState'); if (!el) return;
  const next = $('#next');
  const inside = S.lat != null && inPoly(S.lat, S.lon);
  const addrOk = !!(String(S.building || '').trim() && ((S.district && (String(S.grp || '').trim() || S.zone)) || insideNow()));
  const geo = S.geo || 'idle';
  let html = '', ready = false, btn = '';
  if (S.lat == null) { html = `<div class="msg info">حط الدبوس على مكانك على الخريطة، أو دوس "مكاني الحالي".</div>`; btn = 'حدد مكانك الأول'; }
  else if (!inside) { html = `<div class="msg err"><b>المكان ده برا مدينتي</b><br>إحنا بنخدم جوه ${esc(C.area.name)} بس، فمش هنقدر نوصلك هنا.<br><button type="button" class="btn sm" id="backIn" style="margin-top:8px">ودّيني على ${esc(C.area.name)}</button></div>`; btn = 'المكان برا مدينتي'; }
  else if (geo === 'loading') { html = `<div class="msg info"><span class="sp"></span> بندوّر على العنوان… تقدر تكتبه بإيدك في أي وقت.</div>`; btn = addrOk ? 'التالي: العربية والخدمة' : 'كمّل العنوان'; ready = addrOk; }
  else if (geo === 'fail') { html = `<div class="msg info">المكان جوه ${esc(C.area.name)}، بس مقدرناش نجيب العنوان لوحده. اكتب العنوان بإيدك.<br><button type="button" class="btn sm sec" id="retryGeo" style="margin-top:8px">جرّب تجيب العنوان تاني</button></div>`; btn = addrOk ? 'التالي: العربية والخدمة' : 'كمّل العنوان'; ready = addrOk; }
  else if (!addrOk) { html = `<div class="msg info">المكان جوه ${esc(C.area.name)}. ناقص رقم العمارة${S.district ? '' : ' والمرحلة'}.</div>`; btn = 'كمّل العنوان'; }
  else { html = `<div class="msg ok">تمام، المكان جوه ${esc(C.area.name)} والعنوان اتحدد.</div>`; btn = 'التالي: العربية والخدمة'; ready = true; }
  el.innerHTML = html;
  if (next) { next.disabled = !ready; next.textContent = btn; }
  const bi = $('#backIn'); if (bi) bi.onclick = () => { map.setView([C.area.center.lat, C.area.center.lon], 13); S.lat = null; S.lon = null; if (marker) { marker.remove(); marker = null; } S.geo = 'idle'; locState(); };
  const rg = $('#retryGeo'); if (rg) rg.onclick = () => geocode(S.lat, S.lon);
}
const JUNK = /القاهرة الجديدة|مدينة القاهرة|القاهرة|الجديدة|New Cairo|Cairo|Egypt|مصر/gi;
function shortAddr(j) {
  const a = j.address || {};
  const clean = s => String(s || '').replace(JUNK, '').replace(/[\s،,-]+$/g, '').replace(/^[\s،,-]+/g, '').trim();
  const road = clean(a.road || a.pedestrian || a.neighbourhood || a.suburb);
  const num = a.house_number ? 'عمارة ' + a.house_number : '';
  const base = [road, num].filter(Boolean).join('، ') || clean(String(j.display_name || '').split(',').slice(0, 2).join('، '));
  return ((base ? base + ' · ' : '') + 'مدينتي').slice(0, 200);
}
let geoT;
async function geocode(lat, lon) {
  S.geo = 'loading'; locState();
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), 7000);
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=ar&lat=${lat}&lon=${lon}`, { signal: ctl.signal, headers: { Accept: 'application/json' } });
    clearTimeout(to);
    if (!r.ok) throw new Error('bad status');
    const j = await r.json();
    if (!j || !j.display_name) throw new Error('no address');
    if (!S.addressEdited) { S.address = shortAddr(j); const el = $('#addr'); if (el) el.value = S.address; }
    S.geo = 'ok';
    whereis(lat, lon);
  } catch (e) { S.geo = 'fail'; }
  locState();
}

// phase/group lookup runs in the browser against the reference points shipped with
// the config, so the card rewrites on every pin move with no network round trip.
function havM(aLat, aLon, bLat, bLon) {
  const R = 6371000, r = Math.PI / 180;
  const dLat = (bLat - aLat) * r, dLon = (bLon - aLon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function rankLocal(list, lat, lon) {
  return (list || []).map(p => ({ n: p.n, d: havM(lat, lon, p.la, p.lo) })).sort((x, y) => x.d - y.d).slice(0, 2);
}
function pickLocal(r, hi, mid) {
  if (!r.length) return { v: null, conf: 'none', m: null };
  const best = r[0], second = r[1];
  const near = second && second.d < best.d * 1.3 && second.d < hi * 1.6;
  if (best.d <= hi && !near) return { v: best.n, conf: 'high', m: Math.round(best.d) };
  if (best.d <= mid && !near) return { v: best.n, conf: 'medium', m: Math.round(best.d) };
  if (near && best.d <= hi) return { v: null, conf: 'ambiguous', m: Math.round(best.d) };
  return { v: null, conf: best.d <= mid ? 'far' : 'none', m: Math.round(best.d) };
}
function whereisLocal(lat, lon) {
  const W = C.whereis || { phases: [], groups: [], zones: [] };
  const P = pickLocal(rankLocal(W.phases, lat, lon), 350, 800);
  const G = pickLocal(rankLocal(W.groups, lat, lon), 260, 600);
  let zone = null, zoneM = null;
  for (const z of (W.zones || [])) { const d = havM(lat, lon, z.la, z.lo); if (d <= z.r && (zoneM === null || d < zoneM)) { zone = z.n; zoneM = d; } }
  return { district: P.v, district_conf: P.conf, group: G.v, group_conf: G.conf, phase_m: P.m, group_m: G.m, zone, zone_m: zoneM };
}
function applyWhere(w) {
  const ds = $('#f_dist'), gs = $('#f_grp'), hint = $('#autoHint');
  if (!S.manualPlace) {
    S.zone = !w.district && w.zone ? w.zone : null;
    S.district = w.district || S.zone || '';
    S.grp = w.group || '';
    if (ds) ds.value = /^B\d+$/.test(S.district) ? S.district : '';
    if (gs) gs.value = S.grp;
  }
  if (hint) {
    const bits = [];
    if (S.zone) bits.push(`منطقة ${S.zone}`); else if (S.district) bits.push(`المرحلة ${S.district}`);
    if (S.grp) bits.push(`الجروب ${S.grp}`);
    let msg;
    if (bits.length && w.district_conf === 'high' && w.group_conf !== 'medium') msg = `على حسب مكان الدبوس: ${bits.join(' و ')}.`;
    else if (bits.length) msg = `أقرب قراية: ${bits.join(' و ')} — المكان قريب من حد، راجعها.`;
    else if (w.district_conf === 'ambiguous' || w.group_conf === 'ambiguous') msg = 'المكان ده بين مرحلتين، فمش هخمّن. اختار المرحلة والجروب بنفسك.';
    else msg = 'الخريطة مش فيها اسم المرحلة هنا، اختارها بنفسك.';
    hint.innerHTML = `${ic('pin')} <span>${esc(msg)} رقم العمارة لازم تكتبه بنفسك.</span>`;
  }
  addrPrev();
}
function whereis(lat, lon) { try { applyWhere(whereisLocal(lat, lon)); } catch (e) { } }
function setPin(lat, lon, fly) {
  S.lat = lat; S.lon = lon;
  const e0 = $('#e1'); if (e0) e0.innerHTML = '';
  if (marker) marker.setLatLng([lat, lon]); else marker = L.marker([lat, lon], { draggable: true }).addTo(map).on('dragend', e => { const p = e.target.getLatLng(); setPin(p.lat, p.lng); });
  if (fly) map.setView([lat, lon], 16);
  locState();
  if (inPoly(lat, lon)) whereis(lat, lon);
  clearTimeout(geoT);
  if (inPoly(lat, lon)) geoT = setTimeout(() => geocode(lat, lon), 250);
  else {
    S.geo = 'idle';
    if (!S.manualPlace) {
      S.district = ''; S.grp = '';
      const l = $('#acLine'); if (l) l.textContent = '—';
      const c = $('#addrCard'); if (c) c.classList.add('hide');
      const h = $('#autoHint'); if (h) h.innerHTML = '';
    }
  }
}
function wirePaste() {
  const btn = $('#pasteGo'), inp = $('#pasteIn'), msg = $('#pasteMsg');
  if (!btn || !inp) return;
  const say = (cls, t) => { if (msg) { msg.className = 'msg ' + cls; msg.innerHTML = t; } };
  const run = async () => {
    const t = inp.value.trim();
    if (t.length < 3) return say('info', 'الصق لينك المكان أو اكتب اسمه.');
    btn.disabled = true; say('info', '<span class="sp"></span> بندوّر على المكان…');
    try {
      const r = await api('/api/resolve', { text: t });
      if (!r || !r.ok) return say('info', 'مقدرناش نحدد المكان من الكلام ده. جرّب لينك من جوجل ماب، أو حط الدبوس بإيدك على الخريطة.');
      if (!r.inside) return say('err', 'المكان ده برا مدينتي، وإحنا بنخدم جوه مدينتي بس.');
      setPin(r.lat, r.lon, true);
      say('ok', 'حددنا المكان على الخريطة. راجع الدبوس وكمّل العنوان.');
    } catch (e) { say('err', esc(e.message || 'حصلت مشكلة، جرب تاني')); }
    finally { btn.disabled = false; }
  };
  btn.onclick = run;
  inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } };
}
function initMap() {
  map = L.map('map').setView(S.lat != null ? [S.lat, S.lon] : [C.area.center.lat, C.area.center.lon], S.lat != null ? 16 : 13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
  // Everything outside the Madinaty outline is masked: one polygon whose outer ring is
  // the whole world and whose hole is the real OSM boundary of Madinaty.
  const ring = C.area.poly.map(q => [q[0], q[1]]);
  L.polygon([[[-85, -180], [-85, 180], [85, 180], [85, -180]], ring.slice().reverse()], {
    stroke: false, fillColor: '#0a1720', fillOpacity: .7, interactive: false, className: 'outsideMask',
  }).addTo(map);
  const areaPoly = L.polygon(C.area.poly, { color: '#17a9e6', weight: 2, dashArray: '7 6', fillColor: '#17a9e6', fillOpacity: .07 }).addTo(map);
  if (S.lat == null) map.fitBounds(areaPoly.getBounds(), { padding: [14, 14] });
  marker = null; if (S.lat != null) setPin(S.lat, S.lon);
  map.on('click', e => setPin(e.latlng.lat, e.latlng.lng));
}
// ---------- payment ----------
let payHook = false;
function hookPayReturn() {
  if (payHook) return; payHook = true;
  const reset = () => {
    const b = document.getElementById('pay');
    if (!b || !b.disabled) return;
    b.disabled = false;
    b.textContent = 'تأكيد الحجز';
    const code = S.payCode || '';
    if (code && sessionStorage.getItem('paytry_' + code)) {
      sessionStorage.removeItem('paytry_' + code);
      const box = document.getElementById('e5');
      if (box) box.innerHTML = '<div class="msg err">لم يتم إتمام الدفع. تقدر تحاول تاني، أو تدفع كاش للفني بعد الخدمة.</div>';
    }
  };
  window.addEventListener('pageshow', (ev) => { reset(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reset(); });
  window.addEventListener('focus', reset);
}
async function payScreen(code) {
  const a = $('#app'); BAR.classList.add('hide');
  const phone = sessionStorage.getItem('ph_' + code);
  let b; try { b = await api(`/api/bookings/${code}?phone=${encodeURIComponent(phone || '')}`); } catch (e) { a.innerHTML = `<div class="card"><div class="msg err">${esc(e.message)}</div><a class="btn sec" href="#/" style="margin-top:10px">رجوع للرئيسية</a></div>`; return; }
  if (b.status !== 'held') return trackScreen(code);
  S.payCode = code; hookPayReturn();
  const end = new Date(b.hold_expires).getTime();
  const pm = C.payment_methods; let sel = 'cod', proof = null;
  a.innerHTML = `<div class="card"><h2>${ic('card')} كمّل الدفع</h2><div class="muted" style="text-align:center">الميعاد محجوزلك لمدة</div><div class="timer" id="tm">--:--</div>
  <div class="kv"><span>${esc(b.service)} · ${esc(b.vehicle)}</span><b>${esc(fmtDate(b.start))} ${esc(fmtTime(b.start))}</b></div><div class="kv"><span>الإجمالي</span><b style="font-size:20px">${num(b.price)} جنيه</b></div></div>
  <div class="card"><h3>طريقة الدفع</h3>${pm.map(m => `<button class="opt ${m.enabled ? '' : 'dis'} ${m.id === sel ? 'sel' : ''}" data-m="${m.id}" ${m.enabled ? '' : 'disabled'}><span class="n">${esc(m.label)}</span>${m.enabled ? '' : `<span class="pr" style="color:var(--mut);font-size:13px">${esc(m.note || 'قريباً')}</span>`}</button>`).join('')}<div id="mx"></div><div id="e5"></div><button class="btn" id="pay" style="margin-top:8px">تأكيد الحجز</button><button class="btn sec" id="cx" style="margin-top:8px">إلغاء</button></div>`;
  const mx = () => {
    const m = pm.find(x => x.id === sel);
    if (sel === 'cod') $('#mx').innerHTML = '<div class="msg info">هتدفع كاش للفني بعد ما يخلص الغسيل. مفيش عربون.</div>';
    else if (sel === 'instapay') $('#mx').innerHTML = `<div class="msg info">حوّل <b>${num(b.price)} جنيه</b> على إنستا باي، وبعد التحويل ارفع صورة التحويل هنا. حجزك يفضل "مستني تأكيد الدفع" لحد ما نراجعه.</div>
      ${m.link ? `<a class="btn ip" href="${esc(m.link)}" target="_blank" rel="noopener">افتح إنستا باي وحوّل المبلغ</a>` : ''}
      <div class="kv" style="margin-top:12px"><span>رقم إنستا باي</span><b dir="ltr" style="display:flex;align-items:center;gap:8px">${esc(m.address || '')}<button type="button" class="btn sm sec" id="cp" style="width:auto">نسخ</button></b></div>
      ${m.holder ? `<div class="kv"><span>باسم</span><b>${esc(m.holder)}</b></div>` : ''}
      <label>رقم العملية / المرجع بعد التحويل</label><input id="ref" dir="ltr" inputmode="numeric" placeholder="123456789">
      <label>صورة التحويل (سكرين شوت)</label><input id="pf" type="file" accept="image/*"><div id="pv"></div>`;
    else if (sel === 'online') $('#mx').innerHTML = '<div class="msg info">هتفتح صفحة دفع آمنة (Paymob). أول ما الدفع ينجح الحجز بيتأكد لوحده ومش هتحتاج تبعت حاجة.</div>';
    else $('#mx').innerHTML = '<div class="msg info">اختار طريقة الدفع.</div>';
    const cp = $('#cp');
    if (cp) cp.onclick = async () => { try { await navigator.clipboard.writeText(m.address || ''); cp.textContent = 'اتنسخ'; setTimeout(() => { cp.textContent = 'نسخ'; }, 1500); } catch (e) { cp.textContent = 'مقدرناش'; } };
    const f = $('#pf');
    if (f) f.onchange = () => {
      const file = f.files[0]; proof = null; $('#pv').innerHTML = '';
      if (!file) return;
      if (file.size > 1100000) return err('e5', 'الصورة كبيرة أوي، اختار صورة أصغر (أقل من ١ ميجا)');
      const rd = new FileReader();
      rd.onload = () => { proof = rd.result; $('#pv').innerHTML = `<img src="${proof}" alt="صورة التحويل" style="width:100%;border-radius:14px;margin-top:10px;border:1px solid var(--ln)">`; };
      rd.readAsDataURL(file);
    };
  };
  mx();
  document.querySelectorAll('[data-m]').forEach(el => el.onclick = () => { sel = el.dataset.m; document.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('sel', x === el)); mx(); });
  const tick = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); $('#tm').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); if (!s) { clearInterval(timerId); a.innerHTML = '<div class="card"><div class="msg err">الوقت خلص والميعاد اتفك.</div><a class="btn" href="#/" style="margin-top:10px">احجز ميعاد تاني</a></div>'; } };
  tick(); timerId = setInterval(tick, 1000);
  $('#pay').onclick = async () => {
    if (sel === 'online') {
      $('#pay').disabled = true; $('#pay').textContent = 'بنفتح صفحة الدفع…';
      sessionStorage.setItem('paytry_' + code, '1');
      setTimeout(() => { const pb = $('#pay'); if (pb && pb.disabled) { pb.disabled = false; pb.textContent = 'تأكيد الحجز'; } }, 20000);
      try { const r = await api('/api/pay/start', { code }); location.href = r.url; return; }
      catch (e) { sessionStorage.removeItem('paytry_' + code); err('e5', e.message); $('#pay').disabled = false; $('#pay').textContent = 'تأكيد الحجز'; return; }
    }
    if (sel === 'instapay') {
      if (!($('#ref')?.value || '').trim()) return err('e5', 'اكتب رقم العملية اللي ظهر بعد التحويل');
      if (!proof) return err('e5', 'ارفع صورة التحويل عشان نقدر نراجعها');
    }
    $('#pay').disabled = true; $('#pay').textContent = 'بنأكد…';
    try { await api(`/api/bookings/${code}/pay`, { phone, method: sel, reference: $('#ref')?.value, proof }); location.hash = '#b/' + code; }
    catch (e) { err('e5', e.message); $('#pay').disabled = false; $('#pay').textContent = 'تأكيد الحجز'; }
  };
  $('#cx').onclick = async () => { if (!confirm('تلغي الحجز؟')) return; await api(`/api/bookings/${code}/cancel`, { phone }).catch(() => { }); Object.assign(S, { slot: null }); location.hash = ''; S.step = 3; render(); };
}
const ST = { held: ['مستني الدفع', '#d97706'], confirmed: ['اتأكد ', '#16a34a'], on_the_way: ['الفني في الطريق ', '#0b74a8'], in_progress: ['الغسيل شغال ', '#0b74a8'], done: ['خلص ', '#16a34a'], cancelled: ['اتلغى', '#dc2626'], expired: ['انتهى الوقت', '#dc2626'] };
async function trackScreen(code) {
  const a = $('#app'); BAR.classList.add('hide'); clearInterval(timerId);
  const phone = sessionStorage.getItem('ph_' + code);
  if (!phone) { sessionStorage.setItem('want', code); return lookupScreen(code); }
  let b; try { b = await api(`/api/bookings/${code}?phone=${encodeURIComponent(phone)}`); } catch (e) { a.innerHTML = `<div class="card"><div class="msg err">${esc(e.message)}</div><a class="btn sec" href="#/" style="margin-top:10px">رجوع للرئيسية</a></div>`; return; }
  const st = ST[b.status] || [b.status, '#666'];
  const empName = (b.employee || '').replace(/\s*\([^)]*(الاسم)[^)]*\)/, '').replace(/^فني\s*[١٢12]$/, 'فريق لمعة');
  const canAct = ['confirmed'].includes(b.status);
  a.innerHTML = `<div class="card"><h2 style="text-align:center">${b.status === 'confirmed' ? 'حجزك اتأكد' : b.status === 'done' ? 'الخدمة خلصت' : 'حجز رقم ' + esc(b.code)}</h2><div style="text-align:center;margin-top:6px"><span class="chip" style="background:${st[1]};color:#fff">${st[0]}</span></div>
  <div class="kv"><span>كود الحجز</span><b dir="ltr">${esc(b.code)}</b></div><div class="kv"><span>الخدمة</span><b>${esc(b.service)}</b></div><div class="kv"><span>العربية</span><b>${esc(b.vehicle)}${b.car_model ? ' · ' + esc(b.car_model) : ''}</b></div>${b.car_plate ? `<div class="kv"><span>رقم اللوحة</span><b dir="ltr">${esc(b.car_plate)}</b></div>` : ''}${b.name ? `<div class="kv"><span>الاسم</span><b>${esc(b.name)}</b></div>` : ''}${b.phone ? `<div class="kv"><span>الموبايل</span><b dir="ltr">${esc(b.phone)}</b></div>` : ''}${(b.addons && b.addons.length) ? `<div class="kv"><span>إضافات</span><b>${b.addons.map((a) => esc(a.name)).join(' + ')}</b></div>` : ''}<div class="kv"><span>الميعاد</span><b>${esc(fmtDate(b.start))} ${esc(fmtTime(b.start))}</b></div><div class="kv"><span>العنوان</span><b style="max-width:60%;text-align:left">${esc(b.address)}</b></div>${(b.lat != null && b.lon != null) ? `<div class="kv"><span>الموقع على الخريطة</span><b><a href="https://maps.google.com/?q=${b.lat},${b.lon}" target="_blank" rel="noopener">${ic('pin')} افتح المكان</a></b></div>` : ''}${empName ? `<div class="kv"><span>الفني</span><b>${esc(empName)}</b></div>` : ''}${b.discount ? `<div class="kv"><span>خصم (${esc(b.coupon)})</span><b style="color:var(--ok)">- ${num(b.discount)} جنيه</b></div>` : ''}<div class="kv"><span>الإجمالي</span><b>${num(b.price)} جنيه</b></div><div class="kv"><span>الدفع</span><b>${esc(payLabel(b))}</b></div></div>

  <div class="card">${b.status === 'held' ? `<a class="btn" href="#pay/${esc(b.code)}" style="margin-bottom:8px">كمّل الدفع</a><div class="muted" style="font-size:13px;margin-bottom:8px">لو قفلت صفحة الدفع، تقدر تكمّل من هنا أو تدفع كاش للفني.</div>` : ''}<div class="msg info">احتفظ بالكود <b dir="ltr">${esc(b.code)}</b> ورقم موبايلك، بيهم تقدر تتابع أو تأجل الحجز.</div><div id="e6"></div>
  ${canAct ? `<button class="btn sec" id="rs" style="margin-bottom:8px">${ic('swap')} تأجيل الحجز</button><button class="btn red" id="cx">إلغاء الحجز</button>` : ''}
  ${b.status === 'done' && !b.rating ? `<button class="btn" id="rate" style="margin-top:8px">${ic('star')} قيّم الخدمة</button>` : ''}
  ${b.rating ? `<div class="msg ok">شكراً على تقييمك: ${'★'.repeat(b.rating)}</div>` : ''}
  <button class="btn sec" id="sh" style="margin-top:8px">${ic('share')} شارك الموقع مع حد</button>
  <button class="btn sec" id="nw" style="margin-top:8px">حجز جديد</button></div><div id="rsBox"></div><div style="height:40px"></div>`;
  try { invoiceCard(a, b); } catch (e) { }
  if ($('#cx')) $('#cx').onclick = async () => { if (!confirm('متأكد إنك عايز تلغي؟')) return; try { await api(`/api/bookings/${code}/cancel`, { phone }); trackScreen(code); } catch (e) { err('e6', e.message); } };
  if ($('#rs')) $('#rs').onclick = () => openReschedule(code, phone, b);
  if ($('#rate')) $('#rate').onclick = () => reviewBox(code, phone);
  $('#sh').onclick = async () => { const data = { title: C.brand, text: 'غسيل عربيات لحد باب البيت في مدينتي', url: location.origin + '/' }; try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.url); alert('اتنسخ اللينك'); } } catch (e) { } };
  $('#nw').onclick = () => { Object.assign(S, { step: 1, slot: null, booking: null }); location.hash = ''; };
  if (['confirmed', 'on_the_way', 'in_progress'].includes(b.status)) timerId = setTimeout(() => { if (!document.querySelector('#rsBox .day')) trackScreen(code); }, 25000);
}
function openReschedule(code, phone, b) {
  const box = $('#rsBox');
  const days = []; for (let i = 1; i <= C.max_days_ahead; i++) { const dt = new Date(C.today + 'T12:00:00Z'); dt.setUTCDate(dt.getUTCDate() + i); days.push({ iso: dt.toISOString().slice(0, 10), dow: dt.getUTCDay(), n: dt.getUTCDate() }); }
  box.innerHTML = `<div class="card"><h3>${ic('swap')} تأجيل الحجز</h3><div class="muted">اختار اليوم والميعاد الجديد.</div><div class="days">${days.map((x, i) => `<div class="day ${i === 0 ? 'sel' : ''}" data-d="${x.iso}"><small>${AR[x.dow]}</small><b>${num(x.n)}</b></div>`).join('')}</div><div id="rsSlots" class="muted">بندوّر على المواعيد…</div><div id="e9"></div><button class="btn" id="rsGo" style="margin-top:10px">أكّد التأجيل</button></div>`;
  let date = days[0].iso, slot = null;
  const load = async () => {
    slot = null; const sl = $('#rsSlots'); sl.className = 'muted'; sl.innerHTML = 'بندوّر على المواعيد…';
    try {
      const r = await api('/api/slots', { date, service_id: b.service_id, vehicle_id: b.vehicle_id, addon_ids: [] });
      if (!r.slots.length) { sl.innerHTML = '<div class="msg info">' + (r.no_staff ? 'لسه مفيش فنيين متاحين للحجز. كلمنا على واتساب.' : 'مفيش مواعيد فاضية في اليوم ده، جرب يوم تاني.') + '</div>'; return; }
      sl.className = 'slots'; sl.innerHTML = r.slots.map(s => `<div class="slot" data-s="${s.start}">${esc(fmtTime(s.start))}</div>`).join('');
      sl.querySelectorAll('.slot').forEach(el => el.onclick = () => { slot = el.dataset.s; sl.querySelectorAll('.slot').forEach(x => x.classList.toggle('sel', x === el)); });
    } catch (e) { sl.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
  };
  box.querySelectorAll('.day').forEach(el => el.onclick = () => { date = el.dataset.d; box.querySelectorAll('.day').forEach(x => x.classList.toggle('sel', x === el)); load(); });
  load();
  $('#rsGo').onclick = async () => {
    if (!slot) return err('e9', 'اختار ميعاد جديد');
    const dt = new Date(slot); const hh = String(dt.toLocaleString('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', hour12: false })).padStart(2, '0'); const mm = String(dt.toLocaleString('en-GB', { timeZone: 'Africa/Cairo', minute: '2-digit' })).padStart(2, '0');
    $('#rsGo').disabled = true;
    try { await api(`/api/bookings/${code}/reschedule`, { phone, date, time: hh + ':' + mm }); box.innerHTML = ''; trackScreen(code); }
    catch (e) { err('e9', e.message); $('#rsGo').disabled = false; }
  };
}
function reviewBox(code, phone) {
  const box = $('#rsBox');
  let r = 0;
  box.innerHTML = `<div class="card"><h3>${ic('star')} قيّم الخدمة</h3><div class="stars">${[1, 2, 3, 4, 5].map(i => `<button class="star" data-r="${i}">${ic('star')}</button>`).join('')}</div><textarea id="rv" rows="2" placeholder="اكتب رأيك (اختياري)"></textarea><div id="e9"></div><button class="btn" id="rvGo">ابعت التقييم</button></div>`;
  box.querySelectorAll('.star').forEach(el => el.onclick = () => { r = +el.dataset.r; box.querySelectorAll('.star').forEach(x => x.classList.toggle('on', +x.dataset.r <= r)); });
  $('#rvGo').onclick = async () => {
    if (!r) return err('e9', 'اختار عدد النجوم');
    try { await api(`/api/bookings/${code}/review`, { phone, rating: r, comment: $('#rv').value }); box.innerHTML = '<div class="msg ok">شكراً! رأيك اتسجل.</div>'; setTimeout(() => trackScreen(code), 1200); }
    catch (e) { err('e9', e.message); }
  };
}
function lookupScreen(code) {
  const a = $('#app'); BAR.classList.add('hide');
  a.innerHTML = `<div class="card"><h2>${ic('locate')} تابع حجزك</h2><div class="row" style="gap:8px;margin-bottom:12px"><button class="btn ${code ? 'sec' : ''}" id="mPh" style="flex:1">برقم الموبايل</button><button class="btn ${code ? '' : 'sec'}" id="mCd" style="flex:1">بكود الحجز</button></div><div id="lkB"></div></div>`;
  const phField = () => `<label>رقم الموبايل اللي حجزت بيه</label><input id="lp" inputmode="tel" placeholder="01012345678"><div id="e7"></div>`;
  const phoneMode = () => {
    $('#mPh').className = 'btn'; $('#mCd').className = 'btn sec';
    $('#lkB').innerHTML = `<div class="muted" style="margin-bottom:8px">اكتب رقم الموبايل وهنجيبلك كل حجوزاتك — مش محتاج الكود.</div>` + phField() + `<button class="btn" id="fp" style="margin-top:10px">دوّر على حجوزاتي</button>`;
    $('#fp').onclick = async () => {
      const p = $('#lp').value.trim();
      if (p.replace(/\D/g, '').length < 8) return err('e7', 'اكتب رقم موبايل صح');
      $('#fp').disabled = true; $('#fp').textContent = 'بندوّر…';
      try {
        const r = await api('/api/find', { phone: p });
        if (!r.items.length) { err('e7', 'مفيش حجوزات بالرقم ده. جرّب رقم تاني، أو كلمنا على واتساب.'); $('#fp').disabled = false; $('#fp').textContent = 'دوّر على حجوزاتي'; return; }
        $('#lkB').innerHTML = `<div class="muted" style="margin-bottom:8px">حجوزات الرقم ده — دوس على الحجز اللي عايزه:</div>` + r.items.map(it => `<button class="opt" data-c="${esc(it.code)}" style="width:100%;text-align:right;margin-bottom:8px"><span class="n" dir="ltr">${esc(it.code)}</span><span class="pr">${esc(it.service)} · ${esc(fmtDate(it.start))} ${esc(fmtTime(it.start))} · ${esc((ST[it.status] || [it.status])[0])}</span></button>`).join('') + `<div id="e7"></div>`;
        document.querySelectorAll('[data-c]').forEach(el => el.onclick = () => plateStep(el.dataset.c, p));
      } catch (e) { err('e7', e.message); $('#fp').disabled = false; $('#fp').textContent = 'دوّر على حجوزاتي'; }
    };
  };
  const plateStep = (c, p) => {
    $('#lkB').innerHTML = `<div class="msg info">آخر خطوة: أرقام لوحة العربية بس (اللي في آخر اللوحة). لو مش فاكرها اكتب رقم اللوحة كامل.</div><label>أرقام اللوحة</label><input id="pl" dir="ltr" inputmode="numeric" maxlength="12" placeholder="395"><div id="e7"></div><button class="btn" id="pu" style="margin-top:10px">افتح الحجز</button><button class="btn sec" id="pb" style="margin-top:8px">رجوع</button>`;
    $('#pb').onclick = phoneMode;
    $('#pu').onclick = async () => {
      const v = $('#pl').value.trim();
      if (plateDigits(v).length < 2) return err('e7', 'اكتب أرقام اللوحة');
      $('#pu').disabled = true; $('#pu').textContent = 'بنتأكد…';
      try { await api('/api/bookings/' + c + '/unlock', { phone: p, plate: v }); sessionStorage.setItem('ph_' + c, p); location.hash = '#b/' + c; }
      catch (e) {
        if (e.status === 409) {
          const biz = String(C.public_whatsapp || C.manager_phone || '').replace(/\D/g, '');
          $('#lkB').innerHTML = `<div class="msg err">${esc(e.message)}</div>` + (biz ? `<a class="btn wa" href="${waHref(biz, 'حجز ' + c + ' — محتاج مساعدة في استرجاع الحجز')}" target="_blank" rel="noopener">كلمنا على واتساب</a>` : '') + `<button class="btn sec" id="pb2" style="margin-top:8px">رجوع</button>`;
          const pb2 = $('#pb2'); if (pb2) pb2.onclick = phoneMode;
          return;
        }
        err('e7', e.message); $('#pu').disabled = false; $('#pu').textContent = 'افتح الحجز';
      }
    };
  };
  const codeMode = () => {
    $('#mCd').className = 'btn'; $('#mPh').className = 'btn sec';
    $('#lkB').innerHTML = `<label>كود الحجز</label><input id="lc" dir="ltr" value="${esc(code || '')}" style="text-transform:uppercase">` + phField() + `<button class="btn" id="go" style="margin-top:10px">عرض الحجز</button>`;
    $('#go').onclick = async () => { const c = $('#lc').value.trim().toUpperCase(), p = $('#lp').value.trim(); try { await api(`/api/bookings/${c}?phone=${encodeURIComponent(p)}`); sessionStorage.setItem('ph_' + c, p); location.hash = '#b/' + c; } catch (e) { err('e7', e.message); } };
  };
  $('#mPh').onclick = phoneMode; $('#mCd').onclick = codeMode;
  if (code) codeMode(); else phoneMode();
}
function invoiceRows(b) {
  const rows = [];
  const add = (k, v) => { if (v !== undefined && v !== null && String(v).trim() !== '') rows.push([k, String(v)]); };
  add('كود الحجز', b.code);
  add('الاسم', b.name);
  add('الموبايل', b.phone);
  add('الخدمة', b.service);
  add('نوع العربية', b.vehicle);
  add('الموديل واللون', b.car_model);
  add('رقم اللوحة', b.car_plate);
  add('الميعاد', fmtDate(b.start) + ' · ' + fmtTime(b.start));
  if (b.addons && b.addons.length) add('إضافات', b.addons.map((a) => a.name).join(' + '));
  add('العنوان', b.address);
  add('الدفع', payLabel(b));
  return rows;
}
function invoiceText(b) {
  const L = ['فاتورة ' + C.brand, ''];
  invoiceRows(b).forEach(([k, v]) => L.push(k + ': ' + v));
  if (b.discount) L.push('خصم: ' + b.discount + ' جنيه');
  L.push('الإجمالي: ' + b.price + ' جنيه');
  L.push('');
  L.push('تابع حجزك: ' + location.origin + '/t/' + b.code);
  return L.join(String.fromCharCode(10));
}
function pngFile(cv, name) {
  const data = cv.toDataURL('image/png');
  const bin = atob(data.slice(data.indexOf(',') + 1));
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new File([u8], name, { type: 'image/png' });
}
const INVOICE_LOGO = '/img/icon-192.png';
const INVOICE_LOGO_IMG = new Image();
INVOICE_LOGO_IMG.src = INVOICE_LOGO;
function invoiceCanvas(b) {
  const rows = invoiceRows(b);
  const W = 900, PAD = 60;
  const H = 340 + 300 + rows.length * 66 + 260;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  const F = 'Cairo, system-ui, sans-serif';
  try { x.direction = 'rtl'; } catch (e) { }
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#07202e'); g.addColorStop(1, '#0b3b52');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const lw = 92, lx = W - PAD - lw, ly = 44;
  if (INVOICE_LOGO_IMG && INVOICE_LOGO_IMG.complete && INVOICE_LOGO_IMG.naturalWidth) {
    const rr = 22;
    x.beginPath();
    x.moveTo(lx + rr, ly); x.lineTo(lx + lw - rr, ly); x.arcTo(lx + lw, ly, lx + lw, ly + rr, rr);
    x.lineTo(lx + lw, ly + lw - rr); x.arcTo(lx + lw, ly + lw, lx + lw - rr, ly + lw, rr);
    x.lineTo(lx + rr, ly + lw); x.arcTo(lx, ly + lw, lx, ly + lw - rr, rr);
    x.lineTo(lx, ly + rr); x.arcTo(lx, ly, lx + rr, ly, rr);
    x.closePath();
    x.save(); x.fillStyle = '#ffffff'; x.fill(); x.clip();
    x.drawImage(INVOICE_LOGO_IMG, lx, ly, lw, lw);
    x.restore();
  } else {
    x.fillStyle = '#17a9e6';
    x.beginPath(); x.arc(W - PAD - 30, 90, 34, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '700 34px ' + F; x.fillText('ل', W - PAD - 30, 94);
  }
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  x.font = '700 42px ' + F; x.fillStyle = '#fff';
  x.fillText(C.brand, PAD, 84);
  x.font = '400 24px ' + F; x.fillStyle = 'rgba(255,255,255,.75)';
  x.fillText('فاتورة حجز', PAD, 124);
  const cy = 190, ch = H - cy - 70, r = 36;
  x.fillStyle = '#ffffff';
  x.beginPath();
  x.moveTo(PAD + r, cy); x.lineTo(W - PAD - r, cy); x.arcTo(W - PAD, cy, W - PAD, cy + r, r);
  x.lineTo(W - PAD, cy + ch - r); x.arcTo(W - PAD, cy + ch, W - PAD - r, cy + ch, r);
  x.lineTo(PAD + r, cy + ch); x.arcTo(PAD, cy + ch, PAD, cy + ch - r, r);
  x.lineTo(PAD, cy + r); x.arcTo(PAD, cy, PAD + r, cy, r);
  x.closePath(); x.fill();
  x.textAlign = 'center'; x.fillStyle = '#0e2a3a'; x.font = '700 58px ' + F;
  x.fillText(b.code, W / 2, cy + 96);
  x.font = '400 24px ' + F; x.fillStyle = '#5a7a8a';
  x.fillText('كود الحجز', W / 2, cy + 134);
  try {
    const link = location.origin + '/t/' + encodeURIComponent(b.code);
    const q = qrcode(0, 'M'); q.addData(link); q.make();
    const n = q.getModuleCount(), sc = 6, qs = n * sc;
    const qx = (W - qs) / 2, qy = cy + 170;
    x.fillStyle = '#ffffff'; x.fillRect(qx - 14, qy - 14, qs + 28, qs + 28);
    x.fillStyle = '#0e2a3a';
    for (let r2 = 0; r2 < n; r2++) for (let c2 = 0; c2 < n; c2++) if (q.isDark(r2, c2)) x.fillRect(qx + c2 * sc, qy + r2 * sc, sc, sc);
  } catch (e) { }
  let y = cy + 170 + 232 + 46;
  x.font = '400 26px ' + F;
  rows.forEach(([k, v], i2) => {
    if (i2 % 2 === 0) { x.fillStyle = '#f2f8fc'; x.fillRect(PAD + 24, y - 30, W - 2 * PAD - 48, 56); }
    x.textAlign = 'right'; x.fillStyle = '#5a7a8a'; x.fillText(k, W - PAD - 44, y);
    x.textAlign = 'left'; x.fillStyle = '#0e2a3a';
    x.fillText(v.length > 40 ? v.slice(0, 40) + '…' : v, PAD + 44, y);
    y += 66;
  });
  y += 18;
  x.fillStyle = '#e8f4fb'; x.fillRect(PAD + 24, y - 34, W - 2 * PAD - 48, 74);
  x.textAlign = 'right'; x.fillStyle = '#0e2a3a'; x.font = '700 30px ' + F;
  x.fillText('الإجمالي', W - PAD - 44, y + 14);
  x.textAlign = 'left'; x.fillStyle = '#17a9e6'; x.font = '700 42px ' + F;
  x.fillText(num(b.price) + ' جنيه', PAD + 44, y + 18);
  x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.72)'; x.font = '400 22px ' + F;
  x.fillText('غسيل عربيات لحد باب البيت · مدينتي', W / 2, H - 32);
  return cv;
}
function invoiceCard(a, b) {
  const box = document.createElement('div');
  box.className = 'card';
  box.innerHTML = `<h3>فاتورة الحجز</h3><div id="invBox" style="display:flex;justify-content:center;margin:10px 0"></div><div class="muted" style="text-align:center;margin-bottom:12px">صورة واحدة فيها الكود والـQR وكل التفاصيل.</div><button class="btn" id="invSave">احفظ صورة الفاتورة</button><a class="btn wa" id="invWa" style="margin-top:8px" href="#" rel="noopener">ابعت الفاتورة صورة على واتساب</a><div class="muted" style="text-align:center;margin-top:8px;font-size:13px">هيفتح شيت المشاركة، اختار واتساب وهتتبعت الصورة نفسها. ولو متصفحك مش بيدعم، هيفتح واتساب برسالة فيها كل التفاصيل.</div>`;
  const first = a.querySelector('.card');
  if (!first || !first.parentNode) return;
  first.parentNode.insertBefore(box, first.nextSibling);
  try {
    const cv = invoiceCanvas(b);
    cv.style.width = '100%'; cv.style.maxWidth = '420px'; cv.style.height = 'auto'; cv.style.borderRadius = '14px';
    document.querySelector('#invBox').appendChild(cv);
    document.querySelector('#invSave').onclick = () => {
      try {
        const dl = document.createElement('a');
        dl.href = cv.toDataURL('image/png');
        dl.download = 'lamaa-' + b.code + '.png';
        document.body.appendChild(dl); dl.click(); dl.remove();
      } catch (e) { alert('اضغط مطوّل على الصورة واحفظها.'); }
    };

    document.querySelector('#invWa').onclick = (ev) => {
      ev.preventDefault();
      const openWa = () => window.open(waHref(b.phone, invoiceText(b)), '_blank', 'noopener');
      try {
        if (navigator.share && navigator.canShare) {
          const file = pngFile(cv, 'lamaa-' + b.code + '.png');
          if (navigator.canShare({ files: [file] })) {
            navigator.share({ files: [file], text: 'فاتورة حجز ' + b.code + ' — لمعة مدينتي' })
              .catch((err) => { if (!(err && err.name === 'AbortError')) openWa(); });
            return;
          }
        }
      } catch (e) { }
      openWa();
    };
  } catch (e) { }
  if (b.phone) document.querySelector('#invWa').href = waHref(b.phone, invoiceText(b));
}
boot();

/* ---------- background video: desktop + good connection only, deferred ---------- */
(function bgVideo() {
  try {
    var v = document.getElementById('bgv'); if (!v) return;
    if (!window.matchMedia('(min-width:900px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = navigator.connection || {};
    if (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')) return;
    var start = function () {
      v.addEventListener('playing', function () { v.classList.add('on'); document.body.classList.add('hasvid'); }, { once: true });
      v.src = '/img/bg-video.mp4'; v.load();
      var p = v.play(); if (p && p.catch) p.catch(function () { });
    };
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2500 }); else setTimeout(start, 1500);
  } catch (e) { }
})();

/* ---------- install the app (PWA): one permanent header button ---------- */
(function () {
  var topBtn = document.getElementById('instBtnTop');
  if (!topBtn) return;
  var panel = document.getElementById('instPanel');
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;

  var ua = navigator.userAgent || '';
  var plat = navigator.platform || '';
  var iOS = /iphone|ipad|ipod/i.test(ua) || (plat === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /android/i.test(ua);
  var samsung = /SamsungBrowser/i.test(ua);
  var iosChrome = /CriOS/i.test(ua), iosFF = /FxiOS/i.test(ua), iosEdge = /EdgiOS/i.test(ua), iosOpera = /OPiOS/i.test(ua);
  var iosOther = iOS && (iosChrome || iosFF || iosEdge || iosOpera);
  var inApp = null;
  if (/Instagram/i.test(ua)) inApp = ['انستجرام', 'Instagram'];
  else if (/FBAN|FBAV|FB_IAB|FB4A/i.test(ua)) inApp = ['فيسبوك', 'Facebook'];
  else if (/WhatsApp/i.test(ua)) inApp = ['واتساب', 'WhatsApp'];
  else if (/TikTok|BytedanceWebview|musical_ly/i.test(ua)) inApp = ['تيك توك', 'TikTok'];
  else if (/Snapchat/i.test(ua)) inApp = ['سناب شات', 'Snapchat'];
  else if (/Telegram/i.test(ua)) inApp = ['تيليجرام', 'Telegram'];
  else if (/LinkedInApp/i.test(ua)) inApp = ['لينكدإن', 'LinkedIn'];
  else if (/Twitter/i.test(ua)) inApp = ['إكس (تويتر)', 'X (Twitter)'];
  else if (/; wv\)/i.test(ua)) inApp = ['متصفح جوه تطبيق', 'an in-app browser'];

  var where;
  if (inApp) where = 'انت فاتح من ' + inApp[0] + ' · ' + inApp[1];
  else if (iOS && iosChrome) where = 'انت فاتح من كروم على آيفون · Chrome on iPhone';
  else if (iOS && iosFF) where = 'انت فاتح من فايرفوكس على آيفون · Firefox on iPhone';
  else if (iOS && iosEdge) where = 'انت فاتح من إيدج على آيفون · Edge on iPhone';
  else if (iOS && iosOpera) where = 'انت فاتح من أوبرا على آيفون · Opera on iPhone';
  else if (iOS) where = 'انت فاتح من سفاري على آيفون · Safari on iPhone';
  else if (samsung) where = 'انت فاتح من سامسونج إنترنت · Samsung Internet';
  else if (android) where = 'انت فاتح من كروم على أندرويد · Chrome on Android';
  else where = 'انت فاتح من متصفح على الكمبيوتر · Desktop browser';

  var deferred = (typeof window !== 'undefined' && window.__bip) ? window.__bip : null;
  var installed = standalone;
  function label() {
    topBtn.textContent = installed ? 'التطبيق متثبت ✓' : 'ثبّت التطبيق';
    topBtn.setAttribute('title', installed ? 'التطبيق متثبت' : 'ثبّت التطبيق على شاشتك');
  }
  label();

  // If the app is already installed, Chrome never fires beforeinstallprompt.
  // Ask the browser directly so the button can say "installed" instead of failing.
  try {
    if (!installed && navigator.getInstalledRelatedApps) {
      navigator.getInstalledRelatedApps().then(function (apps) {
        if (apps && apps.length) { installed = true; label(); }
      }).catch(function () { });
    }
  } catch (e) { }

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; window.__bip = e; });
  window.addEventListener('appinstalled', function () { installed = true; deferred = null; label(); hidePanel(); });

  function hidePanel() { if (panel) panel.classList.add('hide'); }
  function row(n, txt) { return '<div class="ipStep"><b>' + n + '</b><span>' + txt + '</span></div>'; }

  function body() {
    if (installed) {
      return row('✓', 'التطبيق متثبت على الجهاز ده. افتحه من أيقونته على سطح المكتب أو من قائمة ابدأ.') +
        row('↗', 'مش لاقي الأيقونة؟ اكتب chrome://apps في شريط العنوان في كروم، أو edge://apps في إيدج.');
    }
    if (inApp) {
      return row('١', 'انت فاتح الصفحة جوه ' + inApp[0] + '. دوس ⋮ ← «افتح في المتصفح» الأول.') +
        row('٢', 'بعد ما تفتح في كروم أو سفاري، اضغط «ثبّت التطبيق» تاني.');
    }
    if (iOS) {
      return row('١', 'دوس زر المشاركة فوق في شريط المتصفح.') +
        row('٢', 'في القائمة، اسحب لتحت لحد «إضافة إلى الشاشة الرئيسية».') +
        row('٣', 'دوس «إضافة إلى الشاشة الرئيسية» ← «إضافة».');
    }
    if (android) {
      return row('١', 'دوس زر المشاركة فوق في شريط المتصفح.') +
        row('٢', 'اختار «إضافة إلى الشاشة الرئيسية» (أو من ⋮ ← نفس الخيار).') +
        row('٣', 'دوس «إضافة».');
    }
    var edge = /Edg\//i.test(ua);
    return row('١', 'دوس ⋮ فوق على يمين المتصفح.') +
      row('٢', 'اختار «Cast, save and share» ← «' + (edge ? 'Apps ← Install this site as an app' : 'Install page as app') + '».') +
      row('٣', 'أو دوس أيقونة التثبيت الصغيرة في شريط العنوان (شاشة عليها سهم).') +
      row('٤', 'لو التطبيق كان متثبت قبل كده ومسحته، اعمل تحديث للصفحة وجرّب تاني.');
  }

  function copyLink(btn) {
    var link = location.origin + '/';
    var done = function () { btn.textContent = 'اتنسخ ✓'; setTimeout(function () { btn.textContent = 'انسخ اللينك'; }, 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, function () { window.prompt('انسخ اللينك', link); });
    else window.prompt('انسخ اللينك', link);
  }

  function showPanel() {
    if (!panel) { location.href = '/install'; return; }
    if (!panel.classList.contains('hide')) { hidePanel(); return; }
    var t = document.getElementById('instPanelTitle');
    var st = document.getElementById('instPanelSteps');
    if (t) t.innerHTML = (installed ? 'التطبيق متثبت ✓' : 'تثبيت «لمعة مدينتي» كتطبيق') +
      '<div class="ipWhere">' + where + '</div>';
    if (st) {
      st.innerHTML = body();
      var cb = st.querySelector('.instCopy');
      if (cb) cb.addEventListener('click', function () { copyLink(cb); });
    }
    panel.classList.remove('hide');
    var r = topBtn.getBoundingClientRect();
    var pw = panel.getBoundingClientRect().width || 290;
    panel.style.top = Math.round(r.bottom + 8) + 'px';
    panel.style.left = Math.min(Math.max(8, Math.round(r.left)), Math.max(8, Math.round(window.innerWidth - pw - 8))) + 'px';
    setTimeout(function () {
      document.addEventListener('click', function onDoc(ev) {
        if (!panel.contains(ev.target) && !topBtn.contains(ev.target)) { hidePanel(); document.removeEventListener('click', onDoc); }
      });
    }, 0);
  }

  topBtn.classList.remove('hide');
  topBtn.addEventListener('click', function () {
    var ev = deferred || window.__bip;
    if (ev && !installed) {
      var d = ev; deferred = null; window.__bip = null;
      d.prompt();
      if (d.userChoice && d.userChoice.then) d.userChoice.then(function (c) {
        if (c && c.outcome === 'accepted') { installed = true; label(); }
        else showPanel();
      });
      return;
    }
    showPanel();
  });
})();

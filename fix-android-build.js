const fs = require('fs');
const path = require('path');

console.log('☕ Pocket Barista - Android Build Fixer');
console.log('=======================================');

// 1. Fix Gradle Network Timeout
const wrapperPath = path.join('android', 'gradle', 'wrapper', 'gradle-wrapper.properties');
if (fs.existsSync(wrapperPath)) {
  let content = fs.readFileSync(wrapperPath, 'utf8');
  if (!content.includes('networkTimeout=180000')) {
    if (content.includes('networkTimeout=')) {
      content = content.replace(/networkTimeout=\d+/, 'networkTimeout=180000');
    } else {
      content += '\nnetworkTimeout=180000\n';
    }
    fs.writeFileSync(wrapperPath, content);
    console.log('✅ Updated Gradle Network Timeout to 3 minutes.');
  } else {
    console.log('✓ Gradle Network Timeout already set.');
  }
}

// 2. Enable New Architecture
const gradlePropsPath = path.join('android', 'gradle.properties');
if (fs.existsSync(gradlePropsPath)) {
  let content = fs.readFileSync(gradlePropsPath, 'utf8');
  if (content.includes('newArchEnabled=false')) {
    content = content.replace('newArchEnabled=false', 'newArchEnabled=true');
    fs.writeFileSync(gradlePropsPath, content);
    console.log('✅ Enabled New Architecture (Fabric).');
  } else {
    console.log('✓ New Architecture already enabled.');
  }
}

// 3. Force C++ Shared Linking (The "Golden Fix")
const rootBuildPath = path.join('android', 'build.gradle');
if (fs.existsSync(rootBuildPath)) {
  let content = fs.readFileSync(rootBuildPath, 'utf8');
  const fixBlock = "\nsubprojects {
    pluginManager.withPlugin(\"com.android.library\") {
        android {
            defaultConfig {
                externalNativeBuild {
                    cmake {
                        arguments \"-DANDROID_STL=c++_shared\", \"-DCMAKE_SHARED_LINKER_FLAGS=-lc++_shared -lm\"
                    }
                }
            }
        }
    }
}";
  
  if (!content.includes('arguments "-DANDROID_STL=c++_shared"')) {
    fs.writeFileSync(rootBuildPath, content + fixBlock);
    console.log('✅ Injected C++ Shared Linker Fixes into root build.gradle.');
  } else {
    console.log('✓ C++ Linker Fixes already present.');
  }
}

// 4. Fix Packaging Options (Pick First)
const appBuildPath = path.join('android', 'app', 'build.gradle');
if (fs.existsSync(appBuildPath)) {
  let content = fs.readFileSync(appBuildPath, 'utf8');
  
  const packagingOptions = "\n    packagingOptions {\n        pickFirst '**/libc++_shared.so'\n        pickFirst '**/libfbjni.so'\n    }";

  if (!content.includes("pickFirst '**/libc++_shared.so'")) {
    // Insert before the closing brace of android {} block
    // This is a naive replacement looking for the last closing brace, assuming standard formatting
    const lastBraceIndex = content.lastIndexOf('}');
    if (lastBraceIndex !== -1) {
      content = content.slice(0, lastBraceIndex) + packagingOptions + "\n" + content.slice(lastBraceIndex);
      fs.writeFileSync(appBuildPath, content);
      console.log('✅ Added Packaging Options to app/build.gradle.');
    }
  } else {
    console.log('✓ Packaging Options already present.');
  }
}

console.log('=======================================');
console.log('🚀 Project patched! You can now run: npm run android');

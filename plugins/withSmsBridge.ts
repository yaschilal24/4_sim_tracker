// // FILE: plugins/withSmsBridge.ts
// import { ConfigPlugin, withAndroidManifest, withPlugins } from '@expo/config-plugins';
// import { AndroidConfig } from '@expo/config-plugins';

// const SMS_PERMISSIONS = [
//   'android.permission.RECEIVE_SMS',
//   'android.permission.READ_SMS',
//   'android.permission.SEND_SMS',
//   'android.permission.READ_PHONE_STATE',
//   'android.permission.READ_PHONE_NUMBERS',
//   'android.permission.RECEIVE_BOOT_COMPLETED',
//   'android.permission.POST_NOTIFICATIONS',
// ];

// const withSmsBridge: ConfigPlugin = (config) => {
//   config = withAndroidManifest(config, (modConfig) => {
//     const manifest = modConfig.modResults;
//     const app = AndroidConfig.Manifest.getMainApplicationOrThrow(manifest);

//     // Ensure permissions are present in the manifest.
//     for (const perm of SMS_PERMISSIONS) {
//       manifest.manifest['uses-permission'] =
//         manifest.manifest['uses-permission'] ?? [];
//       if (
//         !manifest.manifest['uses-permission'].some(
//           (p: { $: { 'android:name': string } }) => p.$['android:name'] === perm
//         )
//       ) {
//         manifest.manifest['uses-permission'].push({ $: { 'android:name': perm } });
//       }
//     }

//     // Register the SMS receivers, service and activity.
//     const receivers = [
//       {
//         $: {
//           'android:name': 'com.foursim.sms.SmsReceiver',
//           'android:exported': 'true',
//           'android:permission': 'android.permission.BROADCAST_SMS',
//         },
//         'intent-filter': [
//           {
//             action: [{ $: { 'android:name': 'android.provider.Telephony.SMS_RECEIVED' } }],
//             $: { 'android:priority': '999' },
//           },
//         ],
//       },
//       {
//         $: {
//           'android:name': 'com.foursim.sms.SmsDeliverReceiver',
//           'android:exported': 'true',
//           'android:permission': 'android.permission.BROADCAST_SMS',
//         },
//         'intent-filter': [
//           {
//             action: [{ $: { 'android:name': 'android.provider.Telephony.SMS_DELIVER' } }],
//             $: { 'android:priority': '999' },
//           },
//         ],
//       },
//       {
//         $: {
//           'android:name': 'com.foursim.sms.MmsDeliverReceiver',
//           'android:exported': 'true',
//           'android:permission': 'android.permission.BROADCAST_WAP_PUSH',
//         },
//         'intent-filter': [
//           {
//             action: [{ $: { 'android:name': 'android.provider.Telephony.WAP_PUSH_DELIVER' } }],
//             data: [{ $: { 'android:mimeType': 'application/vnd.wap.mms-message' } }],
//           },
//         ],
//       },
//       {
//         $: {
//           'android:name': 'com.foursim.sms.BootReceiver',
//           'android:exported': 'true',
//         },
//         'intent-filter': [
//           {
//             action: [
//               { $: { 'android:name': 'android.intent.action.BOOT_COMPLETED' } },
//               { $: { 'android:name': 'android.intent.action.MY_PACKAGE_REPLACED' } },
//             ],
//           },
//         ],
//       },
//     ];

//     app.receiver = app.receiver ?? [];
//     for (const r of receivers) app.receiver.push(r);

//     app.service = app.service ?? [];
//     app.service.push({
//       $: {
//         'android:name': 'com.foursim.sms.RespondViaMessageService',
//         'android:exported': 'true',
//         'android:permission': 'android.permission.SEND_RESPOND_VIA_MESSAGE',
//       },
//       'intent-filter': [
//         {
//           action: [{ $: { 'android:name': 'android.intent.action.RESPOND_VIA_MESSAGE' } }],
//           category: [{ $: { 'android:name': 'android.intent.category.DEFAULT' } }],
//           data: [
//             { $: { 'android:scheme': 'sms' } },
//             { $: { 'android:scheme': 'smsto' } },
//             { $: { 'android:scheme': 'mms' } },
//             { $: { 'android:scheme': 'mmsto' } },
//           ],
//         },
//       ],
//     });

//     app.activity = app.activity ?? [];
//     app.activity.push({
//       $: {
//         'android:name': 'com.foursim.sms.ComposeSmsActivity',
//         'android:exported': 'true',
//       },
//       'intent-filter': [
//         {
//           action: [{ $: { 'android:name': 'android.intent.action.SENDTO' } }],
//           category: [
//             { $: { 'android:name': 'android.intent.category.DEFAULT' } },
//             { $: { 'android:name': 'android.intent.category.BROWSABLE' } },
//           ],
//           data: [
//             { $: { 'android:scheme': 'sms' } },
//             { $: { 'android:scheme': 'smsto' } },
//             { $: { 'android:scheme': 'mms' } },
//             { $: { 'android:scheme': 'mmsto' } },
//           ],
//         },
//         {
//           action: [{ $: { 'android:name': 'android.intent.action.SEND' } }],
//           category: [{ $: { 'android:name': 'android.intent.category.DEFAULT' } }],
//           data: [{ $: { 'android:mimeType': 'text/plain' } }],
//         },
//       ],
//     });

//     return modConfig;
//   });

//   return withPlugins(config, []);
// };

// export default withSmsBridge;
// FILE: plugins/withSmsBridge.js
const { withAndroidManifest, withPlugins } = require('@expo/config-plugins');
const { AndroidConfig } = require('@expo/config-plugins');

const SMS_PERMISSIONS = [
  'android.permission.RECEIVE_SMS',
  'android.permission.READ_SMS',
  'android.permission.SEND_SMS',
  'android.permission.READ_PHONE_STATE',
  'android.permission.READ_PHONE_NUMBERS',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.POST_NOTIFICATIONS',
];

const withSmsBridge = (config) => {
  config = withAndroidManifest(config, (modConfig) => {
    const manifest = modConfig.modResults;
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(manifest);

    manifest.manifest['uses-permission'] = manifest.manifest['uses-permission'] || [];
    for (const perm of SMS_PERMISSIONS) {
      if (
        !manifest.manifest['uses-permission'].some(
          (p) => p.$['android:name'] === perm
        )
      ) {
        manifest.manifest['uses-permission'].push({ $: { 'android:name': perm } });
      }
    }

    app.receiver = app.receiver || [];
    app.receiver.push(
      {
        $: {
          'android:name': 'com.foursim.sms.SmsReceiver',
          'android:exported': 'true',
          'android:permission': 'android.permission.BROADCAST_SMS',
        },
        'intent-filter': [
          {
            action: [{ $: { 'android:name': 'android.provider.Telephony.SMS_RECEIVED' } }],
            $: { 'android:priority': '999' },
          },
        ],
      },
      {
        $: {
          'android:name': 'com.foursim.sms.SmsDeliverReceiver',
          'android:exported': 'true',
          'android:permission': 'android.permission.BROADCAST_SMS',
        },
        'intent-filter': [
          {
            action: [{ $: { 'android:name': 'android.provider.Telephony.SMS_DELIVER' } }],
            $: { 'android:priority': '999' },
          },
        ],
      },
      {
        $: {
          'android:name': 'com.foursim.sms.MmsDeliverReceiver',
          'android:exported': 'true',
          'android:permission': 'android.permission.BROADCAST_WAP_PUSH',
        },
        'intent-filter': [
          {
            action: [{ $: { 'android:name': 'android.provider.Telephony.WAP_PUSH_DELIVER' } }],
            data: [{ $: { 'android:mimeType': 'application/vnd.wap.mms-message' } }],
          },
        ],
      },
      {
        $: { 'android:name': 'com.foursim.sms.BootReceiver', 'android:exported': 'true' },
        'intent-filter': [
          {
            action: [
              { $: { 'android:name': 'android.intent.action.BOOT_COMPLETED' } },
              { $: { 'android:name': 'android.intent.action.MY_PACKAGE_REPLACED' } },
            ],
          },
        ],
      }
    );

    app.service = app.service || [];
    app.service.push({
      $: {
        'android:name': 'com.foursim.sms.RespondViaMessageService',
        'android:exported': 'true',
        'android:permission': 'android.permission.SEND_RESPOND_VIA_MESSAGE',
      },
      'intent-filter': [
        {
          action: [{ $: { 'android:name': 'android.intent.action.RESPOND_VIA_MESSAGE' } }],
          category: [{ $: { 'android:name': 'android.intent.category.DEFAULT' } }],
          data: [
            { $: { 'android:scheme': 'sms' } },
            { $: { 'android:scheme': 'smsto' } },
            { $: { 'android:scheme': 'mms' } },
            { $: { 'android:scheme': 'mmsto' } },
          ],
        },
      ],
    });

    app.activity = app.activity || [];
    app.activity.push({
      $: { 'android:name': 'com.foursim.sms.ComposeSmsActivity', 'android:exported': 'true' },
      'intent-filter': [
        {
          action: [{ $: { 'android:name': 'android.intent.action.SENDTO' } }],
          category: [
            { $: { 'android:name': 'android.intent.category.DEFAULT' } },
            { $: { 'android:name': 'android.intent.category.BROWSABLE' } },
          ],
          data: [
            { $: { 'android:scheme': 'sms' } },
            { $: { 'android:scheme': 'smsto' } },
            { $: { 'android:scheme': 'mms' } },
            { $: { 'android:scheme': 'mmsto' } },
          ],
        },
        {
          action: [{ $: { 'android:name': 'android.intent.action.SEND' } }],
          category: [{ $: { 'android:name': 'android.intent.category.DEFAULT' } }],
          data: [{ $: { 'android:mimeType': 'text/plain' } }],
        },
      ],
    });

    return modConfig;
  });

  return withPlugins(config, []);
};

module.exports = withSmsBridge;